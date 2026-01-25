import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Tottenham Living | Premium Short Stay Accommodation',
    description: 'Premium Short Stay Accommodation in Northumberland Park (N17). All bills included, modern rooms, 35 mins to Central London.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <head>
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@500;700;800&display=swap" rel="stylesheet" />
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
            </head>
            <body>{children}</body>
        </html>
    )
}
