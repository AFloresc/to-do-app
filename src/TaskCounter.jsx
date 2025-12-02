export default function TaskCounter({ pendingCount, totalCount }) {
    return (
        <p>
        Tasques pendents: {pendingCount} / Total: {totalCount}
        </p>
    );
}
