/**
 * Safdo Crypto Shield - Root Layout
 * 
 * Copyright © 2025 Deepak Raghunath Raut. All Rights Reserved.
 * SPDX-License-Identifier: MIT
 */

import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: 'Safdo Crypto Shield | Web3 Security Platform',
    description: 'Privacy-first, non-custodial Web3 security platform for the Polkadot ecosystem',
    authors: [{ name: 'Deepak Raghunath Raut' }],
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body className={inter.className}>{children}</body>
        </html>
    )
}
