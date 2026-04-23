import { Button } from "@heroui/react";


const HeroPage = () => {
    return (
        <div>
            <h2>Hero page</h2>
            <Button>Click me</Button>
            <Button variant="ghost">Hero Button</Button>
            <Button variant="danger-soft">Hero Button</Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="danger">Danger Button</Button>
        </div>
    );
};

export default HeroPage;