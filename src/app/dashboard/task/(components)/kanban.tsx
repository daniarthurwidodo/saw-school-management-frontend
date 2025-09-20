"use client";

import { useState, useEffect } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";
import {
  Card,
  Typography,
  Button,
  Spin,
  Avatar,
  Tag,
  Progress,
  Tooltip,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  UserOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  FileImageOutlined,
} from "@ant-design/icons";
import CreateTaskModal, { CreateTaskFormValues } from "./CreateTaskModal";
import EditMainTaskModal, { EditMainTaskFormValues } from "./EditMainTaskModal";
import CreateSubtaskModal, {
  CreateSubtaskFormValues,
} from "./CreateSubtaskModal";
import EditSubtaskModal, { EditSubtaskFormValues } from "./EditSubtaskModal";
import {
  fetchTaskData,
  transformToKanbanData,
  KanbanData,
  KanbanCard,
  SubTask,
} from "@/lib/taskData";

const { Title, Text } = Typography;

export default function KanbanBoard() {
  const [data, setData] = useState<KanbanData>({ lanes: [] });
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<
    Array<{ id: string; name: string; email: string; avatar: string }>
  >([]);

  // Modal states
  const [createTaskModalOpen, setCreateTaskModalOpen] = useState(false);
  const [editMainTaskModalOpen, setEditMainTaskModalOpen] = useState(false);
  const [createSubtaskModalOpen, setCreateSubtaskModalOpen] = useState(false);
  const [editSubtaskModalOpen, setEditSubtaskModalOpen] = useState(false);

  // Current selections
  const [currentCard, setCurrentCard] = useState<KanbanCard | null>(null);
  const [currentSubtask, setCurrentSubtask] = useState<SubTask | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const taskData = await fetchTaskData();
        const kanbanData = transformToKanbanData(taskData);
        setData(kanbanData);
        setUsers(taskData.users);
      } catch (error) {
        console.error("Failed to load task data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const onDragEnd = (result: DropResult) => {
    const { destination, source } = result;

    // If there's no destination, do nothing
    if (!destination) {
      return;
    }

    // If the item was dropped in the same place, do nothing
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    // Find the source and destination lanes
    const sourceLaneIndex = data.lanes.findIndex(
      (lane) => lane.id === source.droppableId
    );
    const destinationLaneIndex = data.lanes.findIndex(
      (lane) => lane.id === destination.droppableId
    );

    if (sourceLaneIndex === -1 || destinationLaneIndex === -1) {
      return;
    }

    const sourceLane = data.lanes[sourceLaneIndex];
    const destinationLane = data.lanes[destinationLaneIndex];

    // Moving within the same column
    if (sourceLane === destinationLane) {
      const newCards = Array.from(sourceLane.cards);
      const [movedCard] = newCards.splice(source.index, 1);
      newCards.splice(destination.index, 0, movedCard);

      const newLane = {
        ...sourceLane,
        cards: newCards,
      };

      const newLanes = [...data.lanes];
      newLanes[sourceLaneIndex] = newLane;

      setData({
        ...data,
        lanes: newLanes,
      });
      return;
    }

    // Moving between columns
    const sourceCards = Array.from(sourceLane.cards);
    const [movedCard] = sourceCards.splice(source.index, 1);

    const destinationCards = Array.from(destinationLane.cards);
    destinationCards.splice(destination.index, 0, movedCard);

    const newSourceLane = {
      ...sourceLane,
      cards: sourceCards,
    };

    const newDestinationLane = {
      ...destinationLane,
      cards: destinationCards,
    };

    const newLanes = [...data.lanes];
    newLanes[sourceLaneIndex] = newSourceLane;
    newLanes[destinationLaneIndex] = newDestinationLane;

    setData({
      ...data,
      lanes: newLanes,
    });
  };

  const handleCreateTask = (values: CreateTaskFormValues) => {
    const assignee = values.assigneeId
      ? users.find((u) => u.id === values.assigneeId)
      : undefined;

    const newCard: KanbanCard = {
      id: `task-${Date.now()}`,
      type: "task",
      title: values.title,
      description: values.description,
      priority: values.priority,
      assignee,
      dueDate: values.dueDate,
      subtasks: [],
    };

    // Determine which lane based on status
    const targetLaneId = values.status;
    const laneIndex = data.lanes.findIndex((lane) => lane.id === targetLaneId);
    if (laneIndex === -1) return;

    const updatedLanes = [...data.lanes];
    updatedLanes[laneIndex] = {
      ...updatedLanes[laneIndex],
      cards: [...updatedLanes[laneIndex].cards, newCard],
    };

    setData({
      ...data,
      lanes: updatedLanes,
    });
  };

  const handleEditMainTask = (values: EditMainTaskFormValues) => {
    if (!currentCard) return;

    const assignee = values.assigneeId
      ? users.find((u) => u.id === values.assigneeId)
      : undefined;

    // Find current card across all lanes
    let sourceIndex = -1;
    let cardIndex = -1;
    for (let i = 0; i < data.lanes.length; i++) {
      const idx = data.lanes[i].cards.findIndex(
        (card) => card.id === currentCard.id
      );
      if (idx !== -1) {
        sourceIndex = i;
        cardIndex = idx;
        break;
      }
    }

    if (sourceIndex === -1 || cardIndex === -1) return;

    const updatedCard = {
      ...currentCard,
      title: values.title,
      description: values.description,
      priority: values.priority,
      assignee,
      dueDate: values.dueDate,
    };

    // Check if status changed (needs to move lanes)
    const targetLaneId = values.status;
    const targetIndex = data.lanes.findIndex(
      (lane) => lane.id === targetLaneId
    );

    const updatedLanes = [...data.lanes];

    if (targetIndex !== sourceIndex) {
      // Remove from source lane
      updatedLanes[sourceIndex] = {
        ...updatedLanes[sourceIndex],
        cards: updatedLanes[sourceIndex].cards.filter(
          (_, idx) => idx !== cardIndex
        ),
      };
      // Add to target lane
      updatedLanes[targetIndex] = {
        ...updatedLanes[targetIndex],
        cards: [...updatedLanes[targetIndex].cards, updatedCard],
      };
    } else {
      // Update in same lane
      updatedLanes[sourceIndex] = {
        ...updatedLanes[sourceIndex],
        cards: updatedLanes[sourceIndex].cards.map((card, idx) =>
          idx === cardIndex ? updatedCard : card
        ),
      };
    }

    setData({ ...data, lanes: updatedLanes });
  };

  const handleCreateSubtask = (values: CreateSubtaskFormValues) => {
    if (!currentCard) return;

    const assignee = values.assigneeId
      ? users.find((u) => u.id === values.assigneeId)
      : undefined;

    const newSubtask: SubTask = {
      id: `subtask-${Date.now()}`,
      title: values.title,
      description: values.description || "",
      status: values.status,
      priority: values.priority,
      assignee: assignee!,
      dueDate: values.dueDate || new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      images: values.images || [],
    };

    // Find and update the task
    const updatedLanes = data.lanes.map((lane) => ({
      ...lane,
      cards: lane.cards.map((card) =>
        card.id === currentCard.id
          ? { ...card, subtasks: [...(card.subtasks || []), newSubtask] }
          : card
      ),
    }));

    setData({ ...data, lanes: updatedLanes });
  };

  const handleEditSubtask = (values: EditSubtaskFormValues) => {
    if (!currentCard || !currentSubtask) return;

    const assignee = values.assigneeId
      ? users.find((u) => u.id === values.assigneeId)
      : undefined;

    const updatedSubtask = {
      ...currentSubtask,
      title: values.title,
      description: values.description || "",
      status: values.status,
      priority: values.priority,
      assignee: assignee!,
      dueDate: values.dueDate || currentSubtask.dueDate,
      updatedAt: new Date().toISOString(),
      images: values.images || currentSubtask.images || [],
    };

    // Find and update the subtask
    const updatedLanes = data.lanes.map((lane) => ({
      ...lane,
      cards: lane.cards.map((card) =>
        card.id === currentCard.id
          ? {
              ...card,
              subtasks: card.subtasks?.map((st) =>
                st.id === currentSubtask.id ? updatedSubtask : st
              ),
            }
          : card
      ),
    }));

    setData({ ...data, lanes: updatedLanes });
  };

  const handleDeleteSubtask = () => {
    if (!currentCard || !currentSubtask) return;

    const updatedLanes = data.lanes.map((lane) => ({
      ...lane,
      cards: lane.cards.map((card) =>
        card.id === currentCard.id
          ? {
              ...card,
              subtasks: card.subtasks?.filter(
                (st) => st.id !== currentSubtask.id
              ),
            }
          : card
      ),
    }));

    setData({ ...data, lanes: updatedLanes });
  };

  const openCreateTaskModal = () => {
    setCreateTaskModalOpen(true);
  };

  const openEditMainTaskModal = (card: KanbanCard) => {
    setCurrentCard(card);
    setEditMainTaskModalOpen(true);
  };

  const openCreateSubtaskModal = () => {
    setCreateSubtaskModalOpen(true);
  };

  const openEditSubtaskModal = (subtaskId: string) => {
    if (!currentCard) return;
    const subtask = currentCard.subtasks?.find((st) => st.id === subtaskId);
    if (subtask) {
      setCurrentSubtask(subtask);
      setEditSubtaskModalOpen(true);
    }
  };

  if (loading) {
    return (
      <div
        style={{
          height: "70vh",
          backgroundColor: "#f0f2f5",
          padding: "16px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div
      style={{ height: "70vh", backgroundColor: "#f0f2f5", padding: "16px" }}
    >
      <div style={{ marginBottom: "16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexDirection: "row-reverse" }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={openCreateTaskModal}
        >
          Add Task
        </Button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div
          style={{
            display: "flex",
            gap: "16px",
            overflowX: "auto",
            height: "100%",
          }}
        >
          {data.lanes.map((lane) => (
            <div
              key={lane.id}
              style={{
                minWidth: "300px",
                backgroundColor: "white",
                borderRadius: "8px",
                display: "flex",
                flexDirection: "column",
                height: "100%",
              }}
            >
              <div
                style={{
                  padding: "12px",
                  borderBottom: "1px solid #f0f0f0",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Title level={5} style={{ margin: 0 }}>
                  {lane.title} ({lane.cards.length})
                </Title>
              </div>
              <Droppable droppableId={lane.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    style={{
                      flex: 1,
                      minHeight: "200px",
                      backgroundColor: snapshot.isDraggingOver
                        ? "#e6f7ff"
                        : "#fafafa",
                      borderRadius: "0 0 8px 8px",
                      padding: "8px",
                      transition: "background-color 0.2s ease",
                    }}
                  >
                    {lane.cards.map((card, index) => (
                      <Draggable
                        key={card.id}
                        draggableId={card.id}
                        index={index}
                      >
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            style={{
                              ...provided.draggableProps.style,
                              marginBottom: "8px",
                            }}
                          >
                            <Card
                              size="small"
                              style={{
                                backgroundColor: snapshot.isDragging
                                  ? "#e6f7ff"
                                  : "white",
                                boxShadow: snapshot.isDragging
                                  ? "0 4px 8px rgba(0,0,0,0.1)"
                                  : "0 1px 3px rgba(0,0,0,0.1)",
                                transition: "all 0.2s ease",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "flex-end",
                                }}
                              >
                                <Button
                                  type="text"
                                  icon={<EditOutlined />}
                                  onClick={() => openEditMainTaskModal(card)}
                                  title="Edit Task"
                                />
                              </div>

                              <div style={{ marginBottom: "8px" }}>
                                <Text strong>{card.title}</Text>
                                {card.type === "subtask" && (
                                  <Tag
                                    color="blue"
                                    style={{
                                      marginLeft: "8px",
                                      fontSize: "10px",
                                    }}
                                  >
                                    Subtask
                                  </Tag>
                                )}
                              </div>

                              {card.description && (
                                <div style={{ marginBottom: "8px" }}>
                                  <Text
                                    type="secondary"
                                    style={{ fontSize: "12px" }}
                                  >
                                    {card.description}
                                  </Text>
                                </div>
                              )}

                              {card.priority && (
                                <div style={{ marginBottom: "8px" }}>
                                  <Tag
                                    color={
                                      card.priority === "high"
                                        ? "red"
                                        : card.priority === "medium"
                                        ? "orange"
                                        : card.priority === "low"
                                        ? "green"
                                        : "default"
                                    }
                                    style={{ fontSize: "10px" }}
                                  >
                                    {card.priority}
                                  </Tag>
                                </div>
                              )}

                              {card.subtasks && card.subtasks.length > 0 && (
                                <div style={{ marginBottom: "8px" }}>
                                  <div
                                    style={{
                                      display: "flex",
                                      justifyContent: "space-between",
                                      alignItems: "center",
                                      marginBottom: "4px",
                                    }}
                                  >
                                    <Text
                                      type="secondary"
                                      style={{
                                        fontSize: "11px",
                                        fontWeight: "bold",
                                      }}
                                    >
                                      Subtasks
                                    </Text>
                                    <Text
                                      type="secondary"
                                      style={{ fontSize: "10px" }}
                                    >
                                      {
                                        card.subtasks.filter(
                                          (st) => st.status === "completed"
                                        ).length
                                      }
                                      /{card.subtasks.length}
                                    </Text>
                                  </div>
                                  <Progress
                                    percent={Math.round(
                                      (card.subtasks.filter(
                                        (st) => st.status === "completed"
                                      ).length /
                                        card.subtasks.length) *
                                        100
                                    )}
                                    size="small"
                                    showInfo={false}
                                    strokeColor="#52c41a"
                                  />
                                  <div style={{ marginTop: "4px" }}>
                                    {card.subtasks
                                      .slice(0, 3)
                                      .map((subtask) => (
                                        <div
                                          key={subtask.id}
                                          style={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            marginBottom: "2px",
                                            fontSize: "10px",
                                          }}
                                        >
                                          <div
                                            style={{
                                              display: "flex",
                                              alignItems: "center",
                                              flex: 1,
                                            }}
                                          >
                                            {subtask.status === "completed" ? (
                                              <CheckCircleOutlined
                                                style={{
                                                  color: "#52c41a",
                                                  marginRight: "4px",
                                                }}
                                              />
                                            ) : (
                                              <ClockCircleOutlined
                                                style={{
                                                  color: "#faad14",
                                                  marginRight: "4px",
                                                }}
                                              />
                                            )}
                                            <Text
                                              type="secondary"
                                              style={{ fontSize: "10px" }}
                                            >
                                              {subtask.title}
                                            </Text>
                                          </div>
                                          {subtask.images &&
                                            subtask.images.length > 0 && (
                                              <Tooltip
                                                title={`${
                                                  subtask.images.length
                                                } image${
                                                  subtask.images.length > 1
                                                    ? "s"
                                                    : ""
                                                }: ${subtask.images
                                                  .map((img) =>
                                                    img.split("/").pop()
                                                  )
                                                  .join(", ")}`}
                                              >
                                                <div
                                                  style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: "1px",
                                                  }}
                                                >
                                                  {subtask.images
                                                    .slice(0, 3)
                                                    .map((fileName, index) => (
                                                      <div
                                                        key={index}
                                                        style={{
                                                          width: "14px",
                                                          height: "14px",
                                                          backgroundColor:
                                                            "#f0f0f0",
                                                          border:
                                                            "1px solid #d9d9d9",
                                                          borderRadius: "2px",
                                                          display: "flex",
                                                          alignItems: "center",
                                                          justifyContent:
                                                            "center",
                                                          position: "relative",
                                                          overflow: "hidden",
                                                        }}
                                                      >
                                                        <FileImageOutlined
                                                          style={{
                                                            fontSize: "8px",
                                                            color:
                                                              fileName.includes(
                                                                "mockup"
                                                              )
                                                                ? "#52c41a"
                                                                : fileName.includes(
                                                                    "design"
                                                                  )
                                                                ? "#1890ff"
                                                                : fileName.includes(
                                                                    "api"
                                                                  )
                                                                ? "#fa8c16"
                                                                : "#8c8c8c",
                                                          }}
                                                        />
                                                      </div>
                                                    ))}
                                                  {subtask.images.length >
                                                    3 && (
                                                    <Text
                                                      type="secondary"
                                                      style={{
                                                        fontSize: "8px",
                                                        marginLeft: "2px",
                                                      }}
                                                    >
                                                      +
                                                      {subtask.images.length -
                                                        3}
                                                    </Text>
                                                  )}
                                                </div>
                                              </Tooltip>
                                            )}
                                        </div>
                                      ))}
                                    {card.subtasks.length > 3 && (
                                      <Tooltip
                                        title={card.subtasks
                                          .slice(3)
                                          .map((st) => st.title)
                                          .join(", ")}
                                      >
                                        <Text
                                          type="secondary"
                                          style={{
                                            fontSize: "10px",
                                            fontStyle: "italic",
                                          }}
                                        >
                                          +{card.subtasks.length - 3} more...
                                        </Text>
                                      </Tooltip>
                                    )}
                                  </div>
                                </div>
                              )}

                              {card.assignee && (
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    marginTop: "8px",
                                  }}
                                >
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                    }}
                                  >
                                    <Avatar
                                      size="small"
                                      src={card.assignee.avatar}
                                      icon={<UserOutlined />}
                                      style={{ marginRight: "4px" }}
                                    />
                                    <Text
                                      type="secondary"
                                      style={{ fontSize: "11px" }}
                                    >
                                      {card.assignee.name}
                                    </Text>
                                  </div>
                                  {card.dueDate && (
                                    <Text
                                      type="secondary"
                                      style={{ fontSize: "10px" }}
                                    >
                                      {new Date(
                                        card.dueDate
                                      ).toLocaleDateString()}
                                    </Text>
                                  )}
                                </div>
                              )}
                            </Card>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
      {/* Create Task Modal */}
      <CreateTaskModal
        open={createTaskModalOpen}
        onCancel={() => setCreateTaskModalOpen(false)}
        onSubmit={handleCreateTask}
        users={users}
      />

      {/* Edit Main Task Modal */}
      <EditMainTaskModal
        open={editMainTaskModalOpen}
        onCancel={() => {
          setEditMainTaskModalOpen(false);
          setCurrentCard(null);
        }}
        onSubmit={handleEditMainTask}
        onCreateSubtask={openCreateSubtaskModal}
        onEditSubtask={openEditSubtaskModal}
        task={currentCard}
        users={users}
      />

      {/* Create Subtask Modal */}
      <CreateSubtaskModal
        open={createSubtaskModalOpen}
        onCancel={() => setCreateSubtaskModalOpen(false)}
        onSubmit={handleCreateSubtask}
        parentTaskTitle={currentCard?.title || ""}
        users={users}
      />

      {/* Edit Subtask Modal */}
      <EditSubtaskModal
        open={editSubtaskModalOpen}
        onCancel={() => {
          setEditSubtaskModalOpen(false);
          setCurrentSubtask(null);
        }}
        onSubmit={handleEditSubtask}
        onDelete={handleDeleteSubtask}
        subtask={currentSubtask}
        parentTaskTitle={currentCard?.title || ""}
        users={users}
      />
    </div>
  );
}
