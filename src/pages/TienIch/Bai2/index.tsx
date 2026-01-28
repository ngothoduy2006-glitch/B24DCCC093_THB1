import React, { useState, useEffect } from 'react';
import { Card, Button, Input, Table, Space, message, Modal, Form, Checkbox, Tag, Popconfirm } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import '../../TrangChu/components/style.less';


interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

const TodoListPage: React.FC = () => {
  // Danh sách todos
  const [todos, setTodos] = useState<Todo[]>([]);

  // State cho modal thêm/sửa
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');

  // LocalStorage key
  const STORAGE_KEY = 'todoList';

 
  useEffect(() => {
    loadTodosFromStorage();
  }, []);

  /**
   * loadTodosFromStorage: Đọc dữ liệu từ localStorage
   */
  const loadTodosFromStorage = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setTodos(JSON.parse(stored));
      }
    } catch (error) {
      message.error('Lỗi khi tải dữ liệu từ localStorage');
    }
  };

  /**
   * saveTodosToStorage: Lưu todos vào localStorage
   * @param todosToSave - Mảng todos cần lưu
   */
  const saveTodosToStorage = (todosToSave: Todo[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todosToSave));
    } catch (error) {
      message.error('Lỗi khi lưu dữ liệu vào localStorage');
    }
  };

  /**
   * handleAddTodo: Thêm todo mới
   */
  const handleAddTodo = () => {
    if (!inputValue.trim()) {
      message.warning('Vui lòng nhập nội dung todo');
      return;
    }

    const newTodo: Todo = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      completed: false,
      createdAt: Date.now(),
    };

    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    saveTodosToStorage(updatedTodos);
    setInputValue('');
    message.success('Thêm todo thành công');
  };

  /**
   * handleEditTodo: Mở modal để chỉnh sửa todo
   * @param todoId - ID của todo cần sửa
   */
  const handleEditTodo = (todoId: string) => {
    const todo = todos.find((t) => t.id === todoId);
    if (todo) {
      setEditingId(todoId);
      setInputValue(todo.text);
      setIsModalVisible(true);
    }
  };

  /**
   * handleSaveEdit: Lưu thay đổi khi chỉnh sửa
   */
  const handleSaveEdit = () => {
    if (!inputValue.trim()) {
      message.warning('Vui lòng nhập nội dung todo');
      return;
    }

    const updatedTodos = todos.map((todo) =>
      todo.id === editingId ? { ...todo, text: inputValue.trim() } : todo
    );

    setTodos(updatedTodos);
    saveTodosToStorage(updatedTodos);
    setIsModalVisible(false);
    setEditingId(null);
    setInputValue('');
    message.success('Cập nhật todo thành công');
  };

  /**
   * handleDeleteTodo: Xóa todo
   * @param todoId - ID của todo cần xóa
   */
  const handleDeleteTodo = (todoId: string) => {
    const updatedTodos = todos.filter((todo) => todo.id !== todoId);
    setTodos(updatedTodos);
    saveTodosToStorage(updatedTodos);
    message.success('Xóa todo thành công');
  };

  /**
   * handleToggleComplete: Đánh dấu hoàn thành/chưa hoàn thành
   * @param todoId - ID của todo
   */
  const handleToggleComplete = (todoId: string) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
    saveTodosToStorage(updatedTodos);
  };

  /**
   * handleCloseModal: Đóng modal
   */
  const handleCloseModal = () => {
    setIsModalVisible(false);
    setEditingId(null);
    setInputValue('');
  };

  // Cột cho bảng
  const columns = [
    {
      title: 'Trạng thái',
      key: 'completed',
      width: 100,
      render: (_: any, record: Todo) => (
        <Checkbox
          checked={record.completed}
          onChange={() => handleToggleComplete(record.id)}
        />
      ),
    },
    {
      title: 'Nội dung',
      dataIndex: 'text',
      key: 'text',
      render: (text: string, record: Todo) => (
        <span
          style={{
            textDecoration: record.completed ? 'line-through' : 'none',
            color: record.completed ? '#999' : '#000',
          }}
        >
          {text}
        </span>
      ),
    },
    {
      title: 'Trạng thái',
      key: 'status',
      width: 120,
      render: (_: any, record: Todo) => (
        <Tag color={record.completed ? 'green' : 'blue'}>
          {record.completed ? 'Hoàn thành' : 'Chưa hoàn thành'}
        </Tag>
      ),
    },
    {
      title: 'Hành động',
      key: 'action',
      width: 150,
      render: (_: any, record: Todo) => (
        <Space size="middle">
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEditTodo(record.id)}
          >
            Sửa
          </Button>
          <Popconfirm
            title="Bạn có chắc chắn muốn xóa todo này?"
            onConfirm={() => handleDeleteTodo(record.id)}
            okText="Có"
            cancelText="Không"
          >
            <Button danger size="small" icon={<DeleteOutlined />}>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card bodyStyle={{ height: '100%' }}>
      <div className="home-welcome">
        <h2 style={{ marginBottom: 24 }}>Bài 2 - Quản lý Todo List</h2>

        {/* Khu vực nhập và thêm todo mới */}
        <div style={{ marginBottom: 24 }}>
          <Space>
            {/* Input field để nhập nội dung todo */}
            <Input
              placeholder="Nhập nội dung todo..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onPressEnter={handleAddTodo} // Enter để thêm
              style={{ width: 300 }}
            />
            {/* Nút thêm todo */}
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleAddTodo}
            >
              Thêm
            </Button>
          </Space>
        </div>

        {/* Bảng hiển thị danh sách todos với cột: Trạng thái (checkbox), Nội dung, Trạng thái (tag), Hành động */}
        <Table
          columns={columns}
          dataSource={todos}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          locale={{
            emptyText: 'Không có todo nào. Hãy thêm mới!',
          }}
        />

        {/* Modal để chỉnh sửa nội dung todo */}
        <Modal
          title="Chỉnh sửa Todo"
          visible={isModalVisible}
          onOk={handleSaveEdit} // Lưu thay đổi
          onCancel={handleCloseModal} // Đóng mà không lưu
          okText="Lưu"
          cancelText="Hủy"
        >
          <Form layout="vertical">
            <Form.Item label="Nội dung">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Nhập nội dung todo"
              />
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </Card>
  );
};

export default TodoListPage;
