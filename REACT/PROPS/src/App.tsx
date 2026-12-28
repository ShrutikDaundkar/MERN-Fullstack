type GreetingProps = {
    name: string;
};

function Greeting({ name  }: GreetingProps) {
    return <h2>Hello {name}</h2>;
}

function App() {
    return <Greeting name="Shrutik" />;
}

export default App;