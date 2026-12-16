# RoutePulse — Logistics Operations Dashboard

A lightweight logistics operations dashboard built with React and TypeScript to help logistics coordinators monitor shipments, identify potential delivery risks, and manage shipment workflows.

## Live Demo

🚀 **[View RoutePulse](https://routepulse-nine.vercel.app/)**

## Overview

RoutePulse is a logistics operations dashboard designed to help logistics coordinators monitor shipments, identify delivery risks, and manage shipment workflows.

The application provides an overview of shipment distribution, delivery progress, operational risks, and individual shipment details. It allows users to search and filter shipments, investigate shipment information, and update shipment statuses.

## Problem Statement

Logistics operations teams often manage shipments across multiple carriers, routes, and delivery destinations.

Identifying delayed or potentially disrupted shipments and investigating their current status can become difficult without a centralized operational view.

RoutePulse addresses this problem by providing a focused dashboard where users can:

- Monitor shipment activity through a centralized dashboard.
- Identify shipments that are delayed or at risk.
- Search shipments by ID, origin, destination, or carrier.
- Filter shipments based on their current status.
- Review detailed shipment information and tracking events.
- Update shipment status through an operational action.

## Intended User

**Primary user: Logistics Operations Coordinator**

The application is intended for operations coordinators responsible for monitoring shipments and responding to delivery disruptions.

Their primary workflow is:

1. Review the overall shipment dashboard.
2. Identify shipments that require attention.
3. Search or filter to locate specific shipments.
4. Open shipment details to investigate the current situation.
5. Take an operational action and update the shipment status.

## Features

### Dashboard
- Shipment overview with key operational metrics.
- Shipment status distribution visualization.
- Delivery completion overview.
- Centralized shipment listing.

### Shipment Management
- Search by shipment ID, origin, destination, and carrier.
- Filter shipments by status.
- View individual shipment details.
- Review shipment progress and tracking events.
- Mark shipments as delivered.

### User Experience
- Loading, error, and empty states.
- Responsive dashboard layout.
- Accessible labels and keyboard interaction for the details dialog.
- Reusable UI components.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based UI development |
| TypeScript | Static typing and domain modelling |
| Vite | Development server and build tooling |
| CSS | Responsive styling and layout |
| Lucide React | Consistent iconography |
| Recharts | Shipment distribution visualization |
| Vitest | Unit testing |
| React Testing Library | Testing React hooks and components |

## Architecture

The application follows a feature-oriented structure, separating shipment-specific functionality from shared UI and application-level composition.

```text
src/
├── app/
│   └── App.tsx
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   └── Header.tsx
│   │
│   └── ui/
│       ├── MetricCard.tsx
│       └── StatusBadge.tsx
│
├── features/
│   └── shipments/
│       ├── components/
│       │   ├── ShipmentTable.tsx
│       │   └── ShipmentDetails.tsx
│       │
│       ├── hooks/
│       │   └── useShipments.ts
│       │
│       ├── services/
│       │   └── shipmentService.ts
│       │
│       ├── types/
│       │   └── shipment.types.ts
│       │
│       └── data/
│           └── mockShipments.ts
│
├── test/
│   └── setup.ts
│
├── App.tsx
├── index.css
└── main.tsx
```

### Architectural responsibilities

**Application layer**
- Composes the overall dashboard.
- Coordinates data and UI interactions.

**Feature layer**
- Contains shipment-specific components, hooks, services, types, and mock data.
- Keeps business logic isolated from presentation.

**Shared component layer**
- Provides reusable layout and UI components.
- Avoids duplicating common interface patterns.

**Service layer**
- Abstracts shipment data retrieval.
- Allows the mock implementation to be replaced with an API integration without coupling data access to UI components.

## State Management and Data Flow

The application uses React's built-in state management capabilities.

- `useState` manages shipment data, filters, search input, and selected shipment.
- `useMemo` derives filtered shipments and dashboard metrics.
- `useEffect` handles initial data retrieval.
- `useCallback` stabilizes service-loading and update functions.
- A custom `useShipments` hook encapsulates shipment-related state and business logic.

Derived values such as dashboard metrics are calculated from the shipment collection rather than maintained as separate state.

This avoids unnecessary state synchronization and reduces the possibility of inconsistent data.

## Key Technical Decisions

### 1. Feature-oriented architecture

Shipment functionality is grouped into a dedicated feature rather than organizing the entire application around generic component types.

This makes the code easier to navigate and provides a natural boundary for future expansion.

### 2. Custom hook for business logic

The `useShipments` hook centralizes search, filtering, metrics calculation, data loading, and shipment updates.

This keeps the UI components focused on rendering and user interactions.

### 3. Service abstraction

Shipment data retrieval is separated into a service layer.

Although the current implementation uses mock data, this approach provides a straightforward migration path to REST or GraphQL APIs.

### 4. Derived state

Dashboard metrics and filtered shipment records are derived from the main shipment collection.

This avoids maintaining multiple sources of truth.

### 5. Local state management

React state is sufficient for the current application scope. Introducing Redux or another global state library would add unnecessary complexity.

### 6. Reusable components

Components such as `MetricCard` and `StatusBadge` are designed to be independent of shipment-specific business logic.

## Assumptions and Tradeoffs

- The application uses mock shipment data because a backend is outside the assignment scope.
- API latency and failures are simulated to demonstrate loading and error handling.
- Shipment status updates are maintained locally and are not persisted to a server.
- The tracking timeline represents illustrative shipment events.
- The application focuses on a single primary workflow instead of implementing a complete logistics management platform.
- A lightweight React state approach was preferred over introducing additional state management dependencies.
- Advanced capabilities such as real-time tracking, carrier integrations, authentication, and role-based access control are intentionally excluded.

## Getting Started

### Prerequisites

- Node.js (18 or later recommended)
- npm

### Installation

Clone the repository:

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd routepulse
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed by Vite.

### Production Build

```bash
npm run build
```

### Run Tests

```bash
npm run test -- --run
```

## Testing

The project uses Vitest and React Testing Library.

The shipment hook tests cover:

- Initial shipment loading.
- Searching shipments.
- Filtering by shipment status.
- Updating shipment status and derived metrics.
- Handling data retrieval failures.

## Future Improvements

Given additional development time, I would consider the following improvements:

1. **Real API integration:** Replace mock data with backend services and persistent shipment updates.
2. **Real-time updates:** Introduce Server-Sent Events or WebSockets for shipment tracking updates.
3. **Advanced risk management:** Add configurable risk rules based on delivery estimates, carrier performance, and shipment events.
4. **Improved operational workflows:** Support notes, issue resolution, and shipment activity history.
5. **Accessibility:** Complete modal focus management, keyboard navigation, and screen-reader support.
6. **Performance:** Introduce table virtualization and server-side filtering for larger shipment datasets.
7. **Testing:** Expand component, integration, and end-to-end test coverage.

## Scope

This implementation intentionally focuses on a smaller, well-structured frontend application that demonstrates React fundamentals, architecture, data flow, UI/UX judgment, and maintainable engineering practices rather than attempting to build a production-ready logistics platform.

---

**Built with React, TypeScript, and Vite.**# routepulse
