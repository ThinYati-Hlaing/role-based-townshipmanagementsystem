interface LogsDetailProps {
  selectedTask: {
    log_ids: [
      {
        id: number;
        subject: string;
        body: string;
        author: {
          id: number;
          name: string;
        };
        created_at: string;
      },
    ];
  };
}

const LogsDetail: React.FC<LogsDetailProps> = (selectedTask) => {
  console.log(selectedTask, "logssss");
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[500px] table-auto shadow-sm">
        <thead className="bg-[color:var(--color-yellow-100)] px-4 py-4">
          <tr>
            <th className="border-b border-[#DDDDDD] px-4 py-2 text-left text-[color:var(--color-neutral-1)]">
              No
            </th>
            <th className="border-b border-[#DDDDDD] px-4 py-2 text-left text-[color:var(--color-neutral-1)]">
              Name
            </th>
            <th className="border-b border-[#DDDDDD] px-4 py-2 text-left text-[color:var(--color-neutral-1)]">
              Activity
            </th>
            <th className="border-b border-[#DDDDDD] px-4 py-2 text-left text-[color:var(--color-neutral-1)]">
              Date and Time
            </th>
          </tr>
        </thead>
        <tbody>
          {selectedTask?.selectedTask?.log_ids?.length > 0 ? (
            selectedTask?.selectedTask?.log_ids?.map(
              (
                log: {
                  id: number;
                  author: {
                    id: number;
                    name: string;
                  };
                  body: string;
                  created_at: string;
                },
                index: number,
              ) => (
                <tr key={log.id}>
                  <td className="border-b border-[#DDDDDD] px-4 py-4 text-[color:var(--color-neutral-1)]">
                    {index + 1}
                  </td>
                  <td className="border-b border-[#DDDDDD] px-4 py-2 text-[color:var(--color-neutral-1)]">
                    {log?.author?.name}
                  </td>
                  <td className="border-b border-[#DDDDDD] px-4 py-2 text-[color:var(--color-neutral-1)]">
                    {log.body}
                  </td>
                  <td className="border-b border-[#DDDDDD] px-4 py-2 text-[color:var(--color-neutral-1)]">
                    {log.created_at}
                  </td>
                </tr>
              ),
            )
          ) : (
            <tr>
              <td colSpan={4} className="border px-4 py-2 text-center">
                No logs available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
export default LogsDetail;
