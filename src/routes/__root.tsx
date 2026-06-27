import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { type ReactNode } from 'react'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'LayerForge 3D | Custom 3D Printing Services',
      },
      {
        name: 'description',
        content:
          'LayerForge 3D provides high-quality custom 3D printing for prototypes, cosplay, lightsaber parts, replacement parts, miniatures, and engineering projects.',
      },
      {
        name: 'theme-color',
        content: '#080b10',
      },
      {
        property: 'og:title',
        content: 'LayerForge 3D | Custom 3D Printing Services',
      },
      {
        property: 'og:description',
        content:
          'Premium custom 3D printing, rapid prototyping, cosplay props, functional parts, CAD assistance, and finishing services.',
      },
      {
        property: 'og:type',
        content: 'website',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
