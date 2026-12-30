import useLoad from "../../hooks/useLoad";
import { errorMessage } from "../../lib/errors";
import { day } from "../../lib/store";
import adminService from "../../services/adminService";
import Notice from "../ui/Notice";
import { PageLoader } from "../ui/Spinner";

export default function Messages() {
  const { data: messages, error, reload } = useLoad(adminService.messages);
  if (error) return <Notice onRetry={reload}>{errorMessage(error)}</Notice>;
  if (!messages) return <PageLoader label="Loading messages" />;
  if (!messages.length) return <p>No messages yet. They come from the Contact page.</p>;
  return (
    <ul>
      {messages.map((message) => (
        <li key={message.id} className="border-t border-mist py-6">
          <div className="flex flex-wrap justify-between gap-x-6">
            <h3>{message.name}</h3>
            <p>{day(message.created_at)}</p>
          </div>
          <a href={`mailto:${message.email}`} className="link">
            {message.email}
          </a>
          <p className="mt-3 max-w-prose whitespace-pre-line break-words">{message.body}</p>
        </li>
      ))}
    </ul>
  );
}
