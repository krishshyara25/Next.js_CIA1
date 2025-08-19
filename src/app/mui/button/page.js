"use client";

import Button from "@mui/material/Button";


export default function MuiButtonPage() {
    return (
        <div style={{ padding: 32 }}>
            <Button variant="h4" gutterBottom>
                /mui/button
            </Button>
            <Button variant="body1">
                This is a Material UI Button.
            </Button>
        </div>
    );
}