interface LogsDetailProps {
  selectedTask: any;
}
const LogsDetail: React.FC<LogsDetailProps> = (selectedTask) => {
  console.log(selectedTask?.selectedTask?.log_ids, "logssss");
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[500px] table-auto shadow-sm">
        <thead className="bg-[color:var(--color-yellow-100)]">
          <tr>
            <th className="border px-4 py-2 text-left">No</th>
            <th className="border px-4 py-2 text-left">Name</th>
            <th className="border px-4 py-2 text-left">Activity</th>
            <th className="border px-4 py-2 text-left">Date and Time</th>
          </tr>
        </thead>
        <tbody>
          {selectedTask?.selectedTask?.log_ids?.length > 0 ? (
            selectedTask?.selectedTask?.log_ids?.map(
              (log: any, index: number) => (
                <tr key={log.id}>
                  <td className="border px-4 py-2">{index + 1}</td>
                  <td className="border px-4 py-2">{log?.author?.name}</td>
                  <td className="border px-4 py-2">{log.body}</td>
                  <td className="border px-4 py-2">{log.created_at}</td>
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
