import { ChatRoom } from '@/components/pages/ChatRoom'

export default function RoomPage({ params }) {
  return <ChatRoom roomId={params.roomId} />
}