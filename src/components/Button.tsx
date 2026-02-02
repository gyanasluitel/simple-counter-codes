interface ButtonProps {
    text: string;
    onClick: () => void;
}

// text is the button label
// onClick is a function prop that gets called when the button is clicked. This is an example of "lifting state up" where the parent component (App) manages the state and passes down the handler to the child component (Button).
const Button = ({ text, onClick } : ButtonProps) => {
    return (
        <button className="button" onClick={onClick}>
            {text}
        </button>
    )
}

export default Button;