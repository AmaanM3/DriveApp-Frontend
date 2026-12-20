function Table({ columns, children, className, tableClassName }) {
    return (
        <div className={className}>
            <table className={tableClassName}>
                <thead>
                    <tr>
                        {columns.map(column => (
                            <th key={column}>{column}</th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {children}
                </tbody>
            </table>
        </div>
    );
}

export default Table;