interface CounterProps {
    count: number;
}

// This is a stateless functional component that displays the current count
// It receives the count as a prop from its parent component
const Counter = ({ count }: CounterProps) => {
    return (
        <div className="counter">
            <h1 className="counter-title">Counter</h1>
            <p className={"counter-display " +  (count % 2 === 0 ? 'counter-display__even' : 'counter-display__odd')}>{count}</p>
        </div>
    )
}

export default Counter;