"use client";

import Drawer from "@mui/material/Drawer";


export default function MuiDrawerPage() {
    return (
        <div style={{ padding: 32 }}>
            <Drawer variant="h4" gutterBottom>
                /mui/Drawer
            </Drawer>
            <Drawer variant="body1">
                This is a Material UI Drawer component example.
            </Drawer>
        </div>
    );
}