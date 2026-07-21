import "../../styles/table.css";

const DEFAULT_HEADERS = ["Course", "Status", "Progress"];

const DEFAULT_ROWS = [
  ["React", "Completed", "92%"],
  ["Node", "Running", "70%"],
  ["MongoDB", "Completed", "95%"],
  ["Python", "Running", "61%"],
];

function CourseTable({ title = "My Courses", headers = DEFAULT_HEADERS, rows = DEFAULT_ROWS }) {
  return (
    <div className="table-card">
      <h2>{title}</h2>

      <table>
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={headers.length}>No data yet.</td>
            </tr>
          )}
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CourseTable;
