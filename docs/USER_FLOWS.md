# ProReport - User Flow Diagrams

## Document Information

| Item | Detail |
|------|--------|
| Version | 1.0 |
| Last Updated | January 2025 |
| Author | Development Team |
| Status | Draft |

---

## Table of Contents

1. [Overview](#1-overview)
2. [Authentication Flows](#2-authentication-flows)
3. [Dashboard Flows](#3-dashboard-flows)
4. [Project Management Flows](#4-project-management-flows)
5. [Report Management Flows](#5-report-management-flows)
6. [Issue Management Flows](#6-issue-management-flows)
7. [Team Management Flows](#7-team-management-flows)
8. [Analytics Flows](#8-analytics-flows)
9. [Audit Log Flows](#9-audit-log-flows)

---

## 1. Overview

Dokumen ini menjelaskan alur pengguna (user flows) secara detail untuk aplikasi ProReport. Setiap flow mencakup langkah-langkah yang dilakukan pengguna, keputusan yang diambil sistem, dan hasil akhir dari setiap interaksi.

### 1.1 User Personas

| Persona | Role | Primary Tasks |
|---------|------|---------------|
| **Director** | Eksekutif Senior | Review KPI, approve reports, strategic decisions |
| **Manager** | Project Manager | Manage projects, submit reports, resolve issues |

### 1.2 Flow Legend

```
[Rectangle] = User Action / Screen
(Rounded) = System Process
{Diamond} = Decision Point
[[Subroutine]] = Sub-process
[(Database)] = Data Storage
```

---

## 2. Authentication Flows

### 2.1 Login Flow

```mermaid
flowchart TD
    A[User Opens App] --> B{Already Authenticated?}
    B -->|Yes| C[Redirect to Dashboard]
    B -->|No| D[Show Login Page]
    
    D --> E[User Enters Email]
    E --> F[User Enters Password]
    F --> G[Click Login Button]
    
    G --> H{Validate Credentials}
    H -->|Invalid| I[Show Error Message]
    I --> D
    
    H -->|Valid| J[(Fetch User Profile)]
    J --> K{Check User Role}
    
    K -->|Director| L[Set Director Permissions]
    K -->|Manager| M[Set Manager Permissions]
    
    L --> N[Store Session]
    M --> N
    
    N --> O[Redirect to Dashboard]
    O --> P[Log Authentication Event]
```

#### Flow Steps Detail:

| Step | Action | System Response | Error Handling |
|------|--------|-----------------|----------------|
| 1 | User navigates to app | Check existing session | - |
| 2 | Enter email | Validate email format | Show format error |
| 3 | Enter password | - | - |
| 4 | Click login | Authenticate with Supabase Auth | Show auth error |
| 5 | Fetch profile | Query profiles table | Show "Profile not found" |
| 6 | Check role | Query user_roles table | Default to Manager |
| 7 | Set permissions | Apply RLS policies | - |
| 8 | Redirect | Navigate to /dashboard | - |

### 2.2 Logout Flow

```mermaid
flowchart TD
    A[User Clicks Logout] --> B[Confirm Logout Dialog]
    B -->|Cancel| C[Return to Current Page]
    B -->|Confirm| D[Clear Local Session]
    
    D --> E[Invalidate Auth Token]
    E --> F[(Log Logout Event)]
    F --> G[Clear Application State]
    G --> H[Redirect to Login Page]
```

### 2.3 Session Recovery Flow

```mermaid
flowchart TD
    A[App Initialization] --> B{Check Local Storage}
    B -->|No Token| C[Redirect to Login]
    B -->|Token Found| D{Validate Token}
    
    D -->|Expired| E[Attempt Token Refresh]
    E -->|Success| F[Update Local Token]
    E -->|Failed| C
    
    D -->|Valid| G[(Fetch Fresh User Data)]
    F --> G
    
    G --> H[Restore Application State]
    H --> I[Continue to Requested Page]
```

---

## 3. Dashboard Flows

### 3.1 Executive Dashboard View Flow

```mermaid
flowchart TD
    A[Navigate to Dashboard] --> B[(Fetch KPI Data)]
    B --> C[(Fetch Project Summary)]
    C --> D[(Fetch Pending Reports)]
    D --> E[(Fetch Critical Issues)]
    
    E --> F{Data Complete?}
    F -->|No| G[Show Loading Skeleton]
    G --> F
    F -->|Yes| H[Render Dashboard]
    
    H --> I[Display KPI Cards]
    I --> J[Display Progress Charts]
    J --> K[Display Budget Charts]
    K --> L[Display Project Overview]
    L --> M[Display Pending Reports]
    M --> N[Display Critical Issues]
    
    subgraph Realtime Updates
        O[Subscribe to Changes]
        P[Receive Update Event]
        Q[Refresh Affected Component]
    end
    
    N --> O
    O --> P
    P --> Q
    Q --> O
```

#### Dashboard Components Detail:

| Component | Data Source | Refresh Rate | User Actions |
|-----------|-------------|--------------|--------------|
| KPI Cards | projects, reports | Realtime | Click to drill-down |
| Progress Chart | projects.progress | 30 seconds | Hover for details |
| Budget Chart | projects.budget_* | 30 seconds | Hover for details |
| Project Overview | projects | Realtime | Filter, click to view |
| Pending Reports | reports (status=pending) | Realtime | Approve, reject |
| Critical Issues | issues (priority=critical) | Realtime | Resolve, escalate |

### 3.2 KPI Drill-Down Flow

```mermaid
flowchart TD
    A[Click KPI Card] --> B{Which KPI?}
    
    B -->|Active Projects| C[Navigate to Projects Page]
    C --> D[Apply Active Filter]
    
    B -->|Overall Progress| E[Show Progress Modal]
    E --> F[Display Progress by Project]
    
    B -->|On Track| G[Navigate to Projects Page]
    G --> H[Apply On-Track Filter]
    
    B -->|Issues| I[Navigate to Issues Page]
    I --> J[Apply Critical Filter]
    
    B -->|Team| K[Navigate to Team Page]
    K --> L[Show Active Members]
    
    B -->|Reports| M[Navigate to Reports Page]
    M --> N[Apply This Week Filter]
```

---

## 4. Project Management Flows

### 4.1 View Projects Flow

```mermaid
flowchart TD
    A[Navigate to /projects] --> B[(Fetch Projects List)]
    B --> C{User Role?}
    
    C -->|Director| D[Show All Projects]
    C -->|Manager| E[Show Assigned Projects Only]
    
    D --> F[Render Project Grid/List]
    E --> F
    
    F --> G{User Action?}
    
    G -->|Search| H[Filter by Name/Description]
    H --> F
    
    G -->|Filter Status| I[Apply Status Filter]
    I --> F
    
    G -->|Sort| J[Apply Sort Order]
    J --> F
    
    G -->|View Details| K[Navigate to Project Detail]
    
    G -->|Create New| L{Is Manager?}
    L -->|Yes| M[Open Create Project Form]
    L -->|No| N[Action Not Allowed]
```

### 4.2 Create Project Flow (Manager Only)

```mermaid
flowchart TD
    A[Click Create Project] --> B[Open Project Form Modal]
    
    B --> C[Enter Project Name]
    C --> D[Enter Description]
    D --> E[Set Start Date]
    E --> F[Set End Date]
    F --> G[Set Budget Allocated]
    G --> H[Select Priority]
    H --> I[Add Location]
    
    I --> J{Validate Form}
    J -->|Invalid| K[Show Validation Errors]
    K --> C
    
    J -->|Valid| L[(Create Project Record)]
    L --> M[(Add Creator as Project Member)]
    M --> N[(Log Audit Event)]
    
    N --> O[Show Success Toast]
    O --> P[Navigate to Project Detail]
```

#### Form Validation Rules:

| Field | Validation | Error Message |
|-------|------------|---------------|
| name | Required, 3-100 chars | "Nama proyek harus 3-100 karakter" |
| description | Optional, max 1000 chars | "Deskripsi terlalu panjang" |
| start_date | Required, valid date | "Tanggal mulai harus diisi" |
| end_date | Required, > start_date | "Tanggal selesai harus setelah tanggal mulai" |
| budget_allocated | Required, > 0 | "Budget harus lebih dari 0" |
| priority | Required, enum value | "Pilih prioritas" |

### 4.3 View Project Detail Flow

```mermaid
flowchart TD
    A[Navigate to /project/:id] --> B{Check Access Permission}
    
    B -->|No Access| C[Show 403 Error]
    B -->|Has Access| D[(Fetch Project Data)]
    
    D --> E[Render Project Header]
    E --> F[Load Tab Content]
    
    F --> G{Active Tab?}
    
    G -->|Overview| H[Show Project Overview]
    H --> I[Display Progress]
    I --> J[Display Budget Status]
    J --> K[Display Team Members]
    K --> L[Display Recent Activity]
    
    G -->|Timeline| M[Show Timeline View]
    M --> N[(Fetch Milestones)]
    N --> O[Render Gantt/Timeline]
    
    G -->|Photos| P[Show Photo Gallery]
    P --> Q[(Fetch Project Photos)]
    Q --> R[Render Photo Grid]
    
    G -->|Reports| S[Show Report History]
    S --> T[(Fetch Project Reports)]
    T --> U[Render Report List]
```

### 4.4 Update Project Progress Flow

```mermaid
flowchart TD
    A[Open Project Detail] --> B[Click Edit Progress]
    B --> C[Show Progress Slider]
    
    C --> D[Adjust Progress Value]
    D --> E[Add Progress Notes]
    E --> F[Click Save]
    
    F --> G{Validate Input}
    G -->|Invalid| H[Show Error]
    H --> C
    
    G -->|Valid| I[(Update Project Record)]
    I --> J[(Create Audit Log Entry)]
    J --> K{Progress Complete?}
    
    K -->|100%| L[(Update Status to Completed)]
    L --> M[Trigger Completion Notification]
    
    K -->|< 100%| N[Update UI]
    M --> N
    
    N --> O[Show Success Message]
```

### 4.5 Manage Project Team Flow

```mermaid
flowchart TD
    A[Project Detail Page] --> B[Click Team Tab]
    B --> C[(Fetch Project Members)]
    C --> D[Display Team List]
    
    D --> E{User Action?}
    
    E -->|Add Member| F[Open Add Member Dialog]
    F --> G[Search/Select User]
    G --> H[Set Member Role]
    H --> I[(Add to project_members)]
    I --> J[(Log Audit Event)]
    J --> K[Refresh Team List]
    
    E -->|Remove Member| L[Confirm Removal]
    L -->|Cancel| D
    L -->|Confirm| M[(Delete from project_members)]
    M --> N[(Log Audit Event)]
    N --> K
    
    E -->|Change Role| O[Open Role Dialog]
    O --> P[Select New Role]
    P --> Q[(Update project_members)]
    Q --> J
```

---

## 5. Report Management Flows

### 5.1 View Reports Flow

```mermaid
flowchart TD
    A[Navigate to /reports] --> B{User Role?}
    
    B -->|Director| C[(Fetch All Reports)]
    B -->|Manager| D[(Fetch Own/Team Reports)]
    
    C --> E[Render Reports Table]
    D --> E
    
    E --> F{Filter Applied?}
    F -->|Status| G[Filter by Status]
    F -->|Date Range| H[Filter by Date]
    F -->|Project| I[Filter by Project]
    F -->|Author| J[Filter by Author]
    
    G --> E
    H --> E
    I --> E
    J --> E
    
    E --> K{User Action?}
    K -->|View| L[Open Report Detail]
    K -->|Create| M[Open Create Report Form]
    K -->|Export| N[Generate Export File]
```

### 5.2 Create Report Flow (Manager)

```mermaid
flowchart TD
    A[Click Create Report] --> B[Open Report Form]
    
    B --> C[Select Project]
    C --> D[Select Report Type]
    D --> E[Enter Title]
    E --> F[Enter Content/Summary]
    F --> G{Add Attachments?}
    
    G -->|Yes| H[Upload Files to Storage]
    H --> I[Add File References]
    G -->|No| I
    
    I --> J[Select Priority]
    J --> K{Save as Draft or Submit?}
    
    K -->|Draft| L[(Create with status=draft)]
    L --> M[Show Draft Saved Message]
    
    K -->|Submit| N[(Create with status=pending)]
    N --> O[(Notify Directors)]
    O --> P[(Log Audit Event)]
    P --> Q[Show Submission Success]
    
    M --> R[Navigate to Reports List]
    Q --> R
```

### 5.3 Report Review Flow (Director)

```mermaid
flowchart TD
    A[View Pending Report] --> B[Read Report Content]
    B --> C[Review Attachments]
    C --> D{Decision?}
    
    D -->|Need More Info| E[Add Review Comment]
    E --> F[(Update status=revision_needed)]
    F --> G[(Notify Report Author)]
    G --> H[(Log Audit Event)]
    
    D -->|Approve| I[Add Approval Notes]
    I --> J[(Update status=approved)]
    J --> K[(Log Audit Event)]
    K --> L[Trigger Approval Notification]
    
    D -->|Reject| M[Add Rejection Reason]
    M --> N[(Update status=rejected)]
    N --> O[(Notify Report Author)]
    O --> P[(Log Audit Event)]
    
    H --> Q[Refresh Report View]
    L --> Q
    P --> Q
```

### 5.4 Report Revision Flow

```mermaid
flowchart TD
    A[Manager Receives Revision Request] --> B[Open Report]
    B --> C[View Director Comments]
    C --> D[Edit Report Content]
    D --> E{Add More Attachments?}
    
    E -->|Yes| F[Upload New Files]
    F --> G[Update Content]
    E -->|No| G
    
    G --> H[Add Revision Notes]
    H --> I[Resubmit Report]
    
    I --> J[(Update status=pending)]
    J --> K[(Increment revision_count)]
    K --> L[(Log Audit Event)]
    L --> M[(Notify Directors)]
    M --> N[Show Resubmission Success]
```

---

## 6. Issue Management Flows

### 6.1 View Issues Flow

```mermaid
flowchart TD
    A[Navigate to /issues] --> B[(Fetch Issues)]
    B --> C{Apply Default Filters}
    
    C --> D[Show Open Issues First]
    D --> E[Sort by Priority DESC]
    E --> F[Render Issues Table]
    
    F --> G{User Filters?}
    G -->|Status| H[Filter by Status]
    G -->|Priority| I[Filter by Priority]
    G -->|Project| J[Filter by Project]
    G -->|Assignee| K[Filter by Assignee]
    
    H --> F
    I --> F
    J --> F
    K --> F
    
    F --> L{User Action?}
    L -->|View| M[Open Issue Detail]
    L -->|Create| N[Open Create Issue Form]
    L -->|Quick Status| O[Update Status Inline]
```

### 6.2 Create Issue Flow

```mermaid
flowchart TD
    A[Click Create Issue] --> B[Open Issue Form]
    
    B --> C[Select Project]
    C --> D[Enter Issue Title]
    D --> E[Enter Description]
    E --> F[Select Priority]
    F --> G[Select Category]
    G --> H{Assign to Someone?}
    
    H -->|Yes| I[Select Assignee]
    H -->|No| J[Leave Unassigned]
    
    I --> K{Add Attachments?}
    J --> K
    
    K -->|Yes| L[Upload Evidence/Screenshots]
    L --> M[Submit Issue]
    K -->|No| M
    
    M --> N[(Create Issue Record)]
    N --> O[(Log Audit Event)]
    O --> P{Has Assignee?}
    
    P -->|Yes| Q[(Notify Assignee)]
    P -->|No| R[Skip Notification]
    
    Q --> S[Show Success Message]
    R --> S
    S --> T[Navigate to Issue Detail]
```

### 6.3 Issue Resolution Flow

```mermaid
flowchart TD
    A[Open Issue Detail] --> B[Review Issue Information]
    B --> C{Is Assigned to Me?}
    
    C -->|No| D[View Only Mode]
    C -->|Yes| E[Show Action Buttons]
    
    E --> F{Select Action}
    
    F -->|Add Update| G[Open Comment Form]
    G --> H[Enter Progress Update]
    H --> I[(Add to issue_updates)]
    I --> J[(Log Audit Event)]
    
    F -->|Change Status| K[Select New Status]
    K --> L{Status = Resolved?}
    
    L -->|Yes| M[Enter Resolution Details]
    M --> N[(Update Issue Status)]
    N --> O[(Set resolved_at)]
    O --> P[(Log Audit Event)]
    P --> Q[(Notify Reporter)]
    
    L -->|No| R[(Update Issue Status)]
    R --> S[(Log Audit Event)]
    
    F -->|Escalate| T[Select Escalation Level]
    T --> U[(Update Priority to Critical)]
    U --> V[(Notify Directors)]
    V --> W[(Log Audit Event)]
    
    J --> X[Refresh Issue View]
    Q --> X
    S --> X
    W --> X
```

### 6.4 Issue Assignment Flow

```mermaid
flowchart TD
    A[Issue Detail Page] --> B{Current User Role?}
    
    B -->|Director| C[Can Assign Anyone]
    B -->|Manager| D[Can Assign Team Members]
    
    C --> E[Click Assign Button]
    D --> E
    
    E --> F[Open Assignment Dialog]
    F --> G[(Fetch Available Users)]
    G --> H[Display User List]
    
    H --> I[Select Assignee]
    I --> J{Add Assignment Note?}
    
    J -->|Yes| K[Enter Note]
    K --> L[(Update assigned_to)]
    J -->|No| L
    
    L --> M[(Log Audit Event)]
    M --> N[(Notify New Assignee)]
    N --> O[Show Success Message]
    O --> P[Refresh Issue View]
```

---

## 7. Team Management Flows

### 7.1 View Team Flow

```mermaid
flowchart TD
    A[Navigate to /team] --> B[(Fetch Team Members)]
    B --> C{View Preference?}
    
    C -->|Grid| D[Render Member Cards]
    C -->|Table| E[Render Member Table]
    
    D --> F{Filter/Search?}
    E --> F
    
    F -->|Search Name| G[Filter by Name/Email]
    F -->|Filter Role| H[Filter by Role]
    F -->|Filter Status| I[Filter by Active/Inactive]
    
    G --> C
    H --> C
    I --> C
    
    D --> J{User Action?}
    E --> J
    
    J -->|View Profile| K[Open Member Profile]
    J -->|Add Member| L[Open Add Member Dialog]
    J -->|Assign Project| M[Open Project Assignment]
```

### 7.2 Add Team Member Flow

```mermaid
flowchart TD
    A[Click Add Member] --> B{User Role?}
    
    B -->|Not Authorized| C[Show Permission Error]
    B -->|Director/Admin| D[Open Add Member Form]
    
    D --> E[Enter Full Name]
    E --> F[Enter Email Address]
    F --> G[Enter Phone Number]
    G --> H[Select Role]
    H --> I[Enter Position/Title]
    I --> J[Select Department]
    
    J --> K{Validate Form}
    K -->|Invalid| L[Show Validation Errors]
    L --> E
    
    K -->|Valid| M{Email Already Exists?}
    M -->|Yes| N[Show Duplicate Error]
    N --> F
    
    M -->|No| O[(Create Auth User)]
    O --> P[(Create Profile Record)]
    P --> Q[(Create User Role)]
    Q --> R[(Send Welcome Email)]
    R --> S[(Log Audit Event)]
    S --> T[Show Success Message]
    T --> U[Refresh Team List]
```

### 7.3 Assign Member to Project Flow

```mermaid
flowchart TD
    A[Select Team Member] --> B[Click Assign to Project]
    B --> C[Open Assignment Dialog]
    
    C --> D[(Fetch Available Projects)]
    D --> E[Display Project List]
    E --> F[Select Project]
    
    F --> G[Select Member Role in Project]
    G --> H{Already Assigned?}
    
    H -->|Yes| I[Show Already Assigned Message]
    I --> J[Offer to Update Role]
    J -->|Cancel| C
    J -->|Update| K[(Update project_members)]
    
    H -->|No| L[(Create project_members Record)]
    
    K --> M[(Log Audit Event)]
    L --> M
    
    M --> N[(Notify Member)]
    N --> O[Show Success Message]
    O --> P[Update Member's Project List]
```

### 7.4 View Member Workload Flow

```mermaid
flowchart TD
    A[Open Member Profile] --> B[(Fetch Member Data)]
    B --> C[(Fetch Assigned Projects)]
    C --> D[(Fetch Active Issues)]
    D --> E[(Fetch Pending Reports)]
    
    E --> F[Calculate Workload Score]
    F --> G{Workload Level?}
    
    G -->|Overloaded| H[Show Warning Badge]
    G -->|Optimal| I[Show Normal Status]
    G -->|Light| J[Show Available Status]
    
    H --> K[Display Workload Dashboard]
    I --> K
    J --> K
    
    K --> L[Show Project Assignments]
    L --> M[Show Issue Assignments]
    M --> N[Show Report Responsibilities]
    N --> O[Show Performance Metrics]
```

---

## 8. Analytics Flows

### 8.1 View Analytics Dashboard Flow

```mermaid
flowchart TD
    A[Navigate to /analytics] --> B{User Role?}
    
    B -->|Manager| C[Show Personal/Team Analytics]
    B -->|Director| D[Show Organization Analytics]
    
    C --> E[(Fetch Personal Metrics)]
    D --> F[(Fetch All Metrics)]
    
    E --> G[Render Analytics Dashboard]
    F --> G
    
    G --> H{Select Time Range}
    H -->|This Week| I[Filter Last 7 Days]
    H -->|This Month| J[Filter Last 30 Days]
    H -->|This Quarter| K[Filter Last 90 Days]
    H -->|Custom| L[Open Date Picker]
    
    I --> M[(Recalculate Metrics)]
    J --> M
    K --> M
    L --> M
    
    M --> N[Update All Charts]
    N --> O[Update Summary Cards]
```

### 8.2 Analytics Drill-Down Flow

```mermaid
flowchart TD
    A[View Analytics Chart] --> B[Click on Data Point]
    B --> C{Chart Type?}
    
    C -->|Project Progress| D[Show Project List]
    D --> E[Navigate to Project Detail]
    
    C -->|Issue Trends| F[Show Issue Breakdown]
    F --> G[Filter Issues by Period]
    G --> H[Navigate to Issues Page]
    
    C -->|Report Status| I[Show Report Breakdown]
    I --> J[Filter Reports by Status]
    J --> K[Navigate to Reports Page]
    
    C -->|Team Performance| L[Show Team Metrics]
    L --> M[Navigate to Team Page]
```

### 8.3 Export Analytics Flow

```mermaid
flowchart TD
    A[Click Export Analytics] --> B[Select Export Format]
    B --> C{Format?}
    
    C -->|PDF| D[Generate PDF Report]
    C -->|Excel| E[Generate XLSX File]
    C -->|CSV| F[Generate CSV File]
    
    D --> G{Include Charts?}
    G -->|Yes| H[Render Charts as Images]
    H --> I[Embed in PDF]
    G -->|No| I
    
    E --> J[Format Data Tables]
    F --> J
    I --> J
    
    J --> K[(Generate File)]
    K --> L[Trigger Download]
    L --> M[(Log Export Event)]
```

---

## 9. Audit Log Flows

### 9.1 View Audit Log Flow

```mermaid
flowchart TD
    A[Navigate to /audit-log] --> B{User Role?}
    
    B -->|Not Director| C[Show Access Denied]
    B -->|Director| D[(Fetch Audit Logs)]
    
    D --> E[Display Audit Table]
    
    E --> F{Apply Filters?}
    F -->|Date Range| G[Filter by Date]
    F -->|User| H[Filter by User]
    F -->|Action Type| I[Filter by Action]
    F -->|Entity| J[Filter by Entity Type]
    
    G --> E
    H --> E
    I --> E
    J --> E
    
    E --> K{User Action?}
    K -->|View Details| L[Show Log Detail Modal]
    K -->|Export| M[Generate Audit Report]
    K -->|Search| N[Search in Logs]
```

### 9.2 Audit Log Detail Flow

```mermaid
flowchart TD
    A[Click Audit Log Entry] --> B[Open Detail Modal]
    
    B --> C[Display Timestamp]
    C --> D[Display User Info]
    D --> E[Display Action Type]
    E --> F[Display Entity Type]
    F --> G[Display Entity ID]
    
    G --> H{Has Old Values?}
    H -->|Yes| I[Show Previous State]
    I --> J[Show New State]
    H -->|No| J
    
    J --> K{Has Related Entities?}
    K -->|Yes| L[Show Related Links]
    K -->|No| M[Close Modal Option]
    
    L --> N{User Clicks Link?}
    N -->|Yes| O[Navigate to Related Entity]
    N -->|No| M
```

### 9.3 Export Audit Log Flow

```mermaid
flowchart TD
    A[Click Export Audit Log] --> B[Show Export Options]
    
    B --> C[Select Date Range]
    C --> D[Select Format]
    D --> E{Include Sensitive Data?}
    
    E -->|Yes| F[Require Confirmation]
    F --> G{Confirmed?}
    G -->|No| B
    G -->|Yes| H[Include All Fields]
    
    E -->|No| I[Mask Sensitive Fields]
    
    H --> J[(Generate Export)]
    I --> J
    
    J --> K[(Log Export Event)]
    K --> L[Download File]
    L --> M[Show Success Message]
```

---

## 10. Error Handling Flows

### 10.1 Network Error Flow

```mermaid
flowchart TD
    A[User Performs Action] --> B{Network Request}
    B -->|Success| C[Continue Normal Flow]
    
    B -->|Timeout| D[Show Timeout Message]
    D --> E{Retry Available?}
    E -->|Yes| F[Show Retry Button]
    F --> G{User Clicks Retry?}
    G -->|Yes| B
    G -->|No| H[Stay on Current View]
    
    B -->|Network Error| I[Show Connection Error]
    I --> J[Show Offline Indicator]
    J --> K[Queue Action for Retry]
    K --> L{Connection Restored?}
    L -->|Yes| M[Process Queued Actions]
    M --> C
```

### 10.2 Permission Error Flow

```mermaid
flowchart TD
    A[User Attempts Action] --> B{Check Permission}
    B -->|Allowed| C[Proceed with Action]
    
    B -->|Denied| D[Show Permission Error]
    D --> E{Error Type?}
    
    E -->|Role Based| F[Show Role Required Message]
    F --> G[Suggest Contact Admin]
    
    E -->|Ownership| H[Show Ownership Message]
    H --> I[Return to Previous Page]
    
    E -->|Session Expired| J[Show Session Expired]
    J --> K[Redirect to Login]
```

### 10.3 Validation Error Flow

```mermaid
flowchart TD
    A[User Submits Form] --> B{Client Validation}
    B -->|Pass| C[Submit to Server]
    B -->|Fail| D[Highlight Invalid Fields]
    D --> E[Show Field Error Messages]
    E --> F[Focus First Invalid Field]
    
    C --> G{Server Validation}
    G -->|Pass| H[Process Request]
    G -->|Fail| I[Map Server Errors to Fields]
    I --> D
    
    H --> J[Show Success Message]
    J --> K[Navigate to Result]
```

---

## Appendix A: State Transitions

### A.1 Report Status Transitions

```mermaid
stateDiagram-v2
    [*] --> draft: Create
    draft --> pending: Submit
    draft --> draft: Save
    pending --> approved: Director Approves
    pending --> rejected: Director Rejects
    pending --> revision_needed: Needs Changes
    revision_needed --> pending: Resubmit
    approved --> [*]
    rejected --> draft: Revise
    rejected --> [*]: Abandon
```

### A.2 Issue Status Transitions

```mermaid
stateDiagram-v2
    [*] --> open: Create
    open --> in_progress: Start Work
    open --> closed: Close Without Fix
    in_progress --> on_hold: Pause
    in_progress --> resolved: Complete Fix
    on_hold --> in_progress: Resume
    on_hold --> closed: Cancel
    resolved --> verified: Verified
    resolved --> in_progress: Reopen
    verified --> closed: Close
    closed --> open: Reopen
    closed --> [*]
```

### A.3 Project Status Transitions

```mermaid
stateDiagram-v2
    [*] --> planning: Create
    planning --> active: Start
    planning --> cancelled: Cancel
    active --> on_hold: Pause
    active --> completed: Finish
    on_hold --> active: Resume
    on_hold --> cancelled: Cancel
    completed --> [*]
    cancelled --> [*]
```

---

## Appendix B: Notification Triggers

| Event | Trigger | Recipients | Channel |
|-------|---------|------------|---------|
| Report Submitted | Report status → pending | All Directors | In-app, Email |
| Report Approved | Report status → approved | Report Author | In-app, Email |
| Report Rejected | Report status → rejected | Report Author | In-app, Email |
| Issue Created | New issue critical priority | All Directors | In-app |
| Issue Assigned | assigned_to updated | New Assignee | In-app, Email |
| Issue Escalated | Priority → critical | All Directors | In-app, Email |
| Project Milestone | Milestone completed | Project Team | In-app |
| Team Assignment | New project_member | Member | In-app, Email |

---

## Document Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | Jan 2025 | Dev Team | Initial document creation |

---

*End of User Flow Document*
