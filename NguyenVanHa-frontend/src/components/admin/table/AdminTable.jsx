import Table from '@/components/common/Table';

export default function AdminTable({ columns, data, onEdit, onDelete }) {
    const allColumns = [
        ...columns,
        {
            key: 'actions', label: 'Thao tác',
        }
    ];

    const dataWithActions = data.map(row => ({
        ...row,
        actions: (
            <div className="flex gap-2">
                <button onClick={() => onEdit?.(row)} className="text-blue-500 hover:underline text-xs">Sửa</button>
                <button onClick={() => onDelete?.(row.id)} className="text-red-500 hover:underline text-xs">Xóa</button>
            </div>
        )
    }));

    return (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <Table columns={allColumns} data={dataWithActions} />
        </div>
    );
}