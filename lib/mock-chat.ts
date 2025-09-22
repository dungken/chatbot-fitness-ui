// Mock chat data for development

import { Thread, Message } from '@/types/chat';

export const mockMessages: Message[] = [
  {
    id: "1",
    role: "user",
    content: "Xin chào, tôi có thể hỏi về triệu chứng đau đầu được không?",
    timestamp: new Date('2024-01-15T10:00:00'),
  },
  {
    id: "2",
    role: "bot",
    content: "Xin chào! Tôi có thể giúp bạn tìm hiểu về triệu chứng đau đầu. Bạn có thể mô tả chi tiết hơn về tình trạng đau đầu của mình không?\n\n### Một số câu hỏi để tôi hiểu rõ hơn:\n- Đau đầu kéo dài bao lâu?\n- Mức độ đau từ 1-10?\n- Vị trí đau cụ thể ở đâu?\n- Có triệu chứng kèm theo nào khác không?",
    timestamp: new Date('2024-01-15T10:00:30'),
  },
  {
    id: "3",
    role: "user",
    content: "Tôi bị đau đầu khoảng 2 ngày nay, mức độ khoảng 6/10, đau ở vùng thái dương và có cảm giác buồn nôn nhẹ.",
    timestamp: new Date('2024-01-15T10:02:00'),
  },
  {
    id: "4",
    role: "bot",
    content: "Cảm ơn bạn đã chia sẻ thông tin chi tiết. Dựa trên triệu chứng bạn mô tả:\n\n**Có thể là:**\n- Đau đầu căng thẳng\n- Đau nửa đầu (migraine) nhẹ\n- Stress hoặc thiếu ngủ\n\n**Một số biện pháp tạm thời:**\n- Nghỉ ngơi trong môi trường thoáng mát\n- Uống đủ nước\n- Massage nhẹ vùng thái dương\n- Có thể dùng thuốc giảm đau không kê đơn theo hướng dẫn\n\n⚠️ **Lưu ý quan trọng:** Nếu đau đầu không giảm sau 24-48h hoặc có triệu chứng nặng hơn, bạn nên đến gặp bác sĩ để được khám và tư vấn chính xác.",
    timestamp: new Date('2024-01-15T10:03:00'),
  }
];

export const mockThreads: Thread[] = [
  {
    id: "thread-1",
    name: "Tư vấn về đau đầu",
    createdAt: new Date('2024-01-15T10:00:00'),
    updatedAt: new Date('2024-01-15T10:03:00'),
    messages: mockMessages,
    userId: "1"
  },
  {
    id: "thread-2",
    name: "Hỏi về thuốc giảm đau",
    createdAt: new Date('2024-01-14T14:30:00'),
    updatedAt: new Date('2024-01-14T14:45:00'),
    messages: [
      {
        id: "5",
        role: "user",
        content: "Tôi có thể dùng paracetamol và ibuprofen cùng lúc không?",
        timestamp: new Date('2024-01-14T14:30:00'),
      },
      {
        id: "6",
        role: "bot",
        content: "Đây là câu hỏi rất quan trọng về an toàn thuốc!\n\n**Trả lời ngắn:** Có thể, nhưng cần tuân thủ liều lượng và khoảng cách thời gian.\n\n**Chi tiết:**\n- Paracetamol và Ibuprofen có cơ chế tác dụng khác nhau\n- Có thể dùng cách nhau 2-3 tiếng\n- Không vượt quá liều khuyến cáo của từng loại\n\n⚠️ **Quan trọng:** Nên tham khảo ý kiến dược sĩ hoặc bác sĩ trước khi kết hợp thuốc, đặc biệt nếu bạn có bệnh lý khác.",
        timestamp: new Date('2024-01-14T14:32:00'),
      }
    ],
    userId: "1"
  },
  {
    id: "thread-3",
    name: "Chăm sóc răng miệng",
    createdAt: new Date('2024-01-13T09:15:00'),
    updatedAt: new Date('2024-01-13T09:20:00'),
    messages: [
      {
        id: "7",
        role: "user",
        content: "Tôi nên đánh răng bao lâu một lần?",
        timestamp: new Date('2024-01-13T09:15:00'),
      },
      {
        id: "8",
        role: "bot",
        content: "**Tần suất đánh răng khuyến nghị:**\n\n🦷 **Tối thiểu:** 2 lần/ngày (sáng và tối)\n🦷 **Lý tưởng:** Sau mỗi bữa ăn (nếu có thể)\n🦷 **Thời gian:** Ít nhất 2 phút mỗi lần\n\n**Lưu ý thêm:**\n- Dùng kem đánh răng có fluoride\n- Thay bàn chải 3-4 tháng/lần\n- Sử dụng chỉ nha khoa hàng ngày\n- Tái khám nha sĩ 6 tháng/lần",
        timestamp: new Date('2024-01-13T09:17:00'),
      }
    ],
    userId: "1"
  }
];

export const getSampleThreads = (): Thread[] => {
  return mockThreads;
};