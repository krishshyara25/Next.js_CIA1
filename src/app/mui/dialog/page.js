"use client";

import Dialog from "@mui/material/Dialog";


export default function MuiDialogPage() {
    return (
        <div style={{ padding: 32 }}>
            <Dialog variant="h4" gutterBottom>
                /mui/dialog
            </Dialog>
            <Dialog variant="body1">
                This is a Material UI Dialog component example.
            </Dialog>
        </div>
    );
}