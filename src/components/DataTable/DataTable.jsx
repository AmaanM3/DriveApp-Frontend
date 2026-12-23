function DataTable({ columns, children, className }) {
    return (
        <div className={className}>
            <table>
                <thead>
                    <tr>
                        {columns.map(column => (
                            <th key={column}>{column}</th>
                        ))}
                    </tr>
                </thead>

                <tbody>{children}</tbody>
            </table>
        </div>
    );
}

export default DataTable;