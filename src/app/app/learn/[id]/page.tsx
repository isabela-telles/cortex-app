"use client"

import { useParams } from "next/navigation"
import { TopicDetail } from "@/components/app/learn/topic-detail"

export default function PaginaTopico() {
  const { id } = useParams<{ id: string }>()
  return <TopicDetail topicId={id} />
}
