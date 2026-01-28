import React, { useRef, useState } from 'react';
import { Card, Button, InputNumber, Typography, Space, message } from 'antd';
import '../../TrangChu/components/style.less';

const { Title, Paragraph } = Typography;

/**
 * Bài 1 - Trò chơi đoán số (Việt)
 * - Hệ thống sinh ngẫu nhiên 1 số trong [1, 100] khi trang được tải hoặc khi nhấn 'Làm mới'.
 * - Người chơi có tối đa 10 lượt để đoán.
 * - Sau mỗi lần đoán, hệ thống sẽ thông báo:
 *    + "Bạn đoán quá thấp!" nếu dự đoán < số đúng
 *    + "Bạn đoán quá cao!" nếu dự đoán > số đúng
 *    + "Chúc mừng! Bạn đã đoán đúng!" nếu đúng
 * - Nếu dùng hết 10 lượt mà chưa đúng, hiển thị "Bạn đã hết lượt! Số đúng là [số ngẫu nhiên]."
 *
 * Tôi đã để tên biến và hàm rõ ràng để dễ hiểu:
 * - `targetRef`: lưu số ngẫu nhiên (không gây re-render khi thay đổi)
 * - `attempts`: số lượt đã đoán
 * - `guess`: giá trị nhập từ người dùng
 * - `finished`: trạng thái kết thúc ván (đoán đúng hoặc hết lượt)
 */
const GuessNumberPage: React.FC = () => {
  // Mã số cần đoán (dùng useRef để tránh re-render khi thay đổi)
  const targetRef = useRef<number>(Math.floor(Math.random() * 100) + 1);

  // Số lượt đã dùng
  const [attempts, setAttempts] = useState(0);

  // Giá trị người chơi nhập
  const [guess, setGuess] = useState<number | null>(null);

  // Cờ báo ván đã kết thúc (đoán đúng hoặc hết lượt)
  const [finished, setFinished] = useState(false);

  // Số lượt tối đa
  const maxAttempts = 10;

  /**
   * resetGame: Khởi động lại trò chơi
   * - Sinh số mới
   * - Đặt lại lượt, giá trị và trạng thái
   */
  const resetGame = () => {
    targetRef.current = Math.floor(Math.random() * 100) + 1;
    setAttempts(0);
    setGuess(null);
    setFinished(false);
    message.success('Trò chơi đã được làm mới. Bắt đầu đoán lại!');
  };

  /**
   * submitGuess: Xử lý khi người chơi nhấn "Đoán"
   * - Kiểm tra giá trị hợp lệ
   * - Tăng lượt
   * - So sánh với số đúng và thông báo kết quả
   */
  const submitGuess = () => {
    if (finished) return; // Nếu đã kết thúc thì không xử lý

    // Kiểm tra đã nhập hay chưa
    if (guess === null || Number.isNaN(guess)) {
      message.warning('Vui lòng nhập một số từ 1 đến 100');
      return;
    }

    const val = Number(guess);
    const target = targetRef.current;
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    // Nếu đúng
    if (val === target) {
      message.success('Chúc mừng! Bạn đã đoán đúng!');
      setFinished(true);
      return;
    }

    // Nếu đã dùng hết lượt
    if (nextAttempts >= maxAttempts) {
      message.error(`Bạn đã hết lượt! Số đúng là ${target}.`);
      setFinished(true);
      return;
    }

    // Thông báo cao/ thấp
    if (val < target) {
      message.info('Bạn đoán quá thấp!');
    } else {
      message.info('Bạn đoán quá cao!');
    }
  };

  return (
    <Card bodyStyle={{ height: '100%' }}>
      <div className="home-welcome">
        <Title level={2}>Bài 1 - Đoán số</Title>
        <Paragraph>Hệ thống đã sinh một số ngẫu nhiên từ 1 đến 100. Bạn có 10 lượt để đoán.</Paragraph>

        <Space direction="vertical" size="large">
          <div>
            <InputNumber
              min={1}
              max={100}
              value={guess === null ? undefined : guess}
              onChange={(v) => setGuess(v as number)}
            />
            <Button type="primary" style={{ marginLeft: 8 }} onClick={submitGuess} disabled={finished}>
              Đoán
            </Button>
            <Button style={{ marginLeft: 8 }} onClick={resetGame}>
              Làm mới
            </Button>
          </div>

          <div>
            <strong>Lượt đã sử dụng:</strong> {attempts} / {maxAttempts}
          </div>

          {finished && (
            <div>
              <Button onClick={resetGame}>Chơi lại</Button>
            </div>
          )}
        </Space>
      </div>
    </Card>
  );
};

export default GuessNumberPage;
