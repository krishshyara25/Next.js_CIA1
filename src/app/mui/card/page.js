"use client";

import Card from "@mui/material/Card";


export default function MuiCardPage() {
    return (
        <div style={{ padding: 32 }}>
            <Card variant="h4" gutterBottom>
                /mui/typography
            </Card>
            <Card variant="body1">
                This is a Material UI Card component example.
            </Card>
        </div>
    );
}