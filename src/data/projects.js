export const projects = [
    {
        id: "payment-order-manager",
        name: "Payment Order Manager",
        file: "payment-order.tsx",
        subtitle: "Internal Payment Workflows, Wallet Ledger & Arabic RTL Financial Reporting",
        category: "Full Stack · Real-Time",
        code: [
            { text: "export const ", cls: "kw" },
            { text: "PaymentOrder", cls: "fn" },
            { text: " = () => {\n", cls: "plain" },
            { text: "  // Full-stack order platform\n", cls: "cm" },
            { text: "  return ", cls: "kw" },
            { text: "<PaymentDashboard />", cls: "str" },
            { text: ";\n};", cls: "plain" },
        ],
        purpose:
            "Full-stack Arabic payment order management system built to streamline internal purchase orders, multi-role approvals, wallet ledger operations, and printable financial reporting.",
        challenge:
            "Eliminating N+1 database queries on receipt listings while broadcasting live approval state changes across connected users without page refreshes.",
        contribution:
            "Built real-time Socket.io event broadcasting, a 3-role RBAC system (Viewer, Admin, SuperUser) covering 10+ actions, an aggregation-based item-fetching helper that cut receipt load times by over 60%, and printable A5 Arabic RTL reports for purchase, addMoney, and reset operations.",
        stack: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io"],
        githubUrl: "https://github.com/adham7700/PaymentOrderManager",
        liveUrl: "https://payment-order-manager-app.vercel.app/",
        images: [
            {
                src: "/projects/payment-order-1.svg",
                alt: "PaymentOrderManager overview dashboard illustrative preview",
                label: "Main Interface",
                caption:
                    "Order & approval workflow dashboard with live Socket.io sync and wallet ledger controls (illustrative preview — replace with screenshot).",
            },
            {
                src: "/projects/payment-order-2.svg",
                alt: "PaymentOrderManager printable A5 Arabic RTL report illustrative preview",
                label: "Financial Reports",
                caption:
                    "Printable A5 Arabic RTL financial report view with itemized breakdowns and aggregation-powered loading (illustrative preview — replace with screenshot).",
            },
        ],
    },
    {
        id: "stocksquares",
        name: "StockSquares",
        file: "stock-squares.ts",
        subtitle: "Stock-Market Education & Virtual Trading Simulation Platform",
        category: ".NET Backend · Full Stack",
        code: [
            { text: "class ", cls: "kw" },
            { text: "StockDashboard", cls: "fn" },
            { text: " {\n", cls: "plain" },
            { text: "  // Analytics & Trading UI\n", cls: "cm" },
            { text: "  widgets = [", cls: "plain" },
            { text: '"Charts"', cls: "str" },
            { text: ", ", cls: "plain" },
            { text: '"Reports"', cls: "str" },
            { text: "];\n}", cls: "plain" },
        ],
        purpose:
            "Comprehensive stock-market education and virtual trading platform combining structured courses, portfolio tracking, simulated trading, and AI-driven investment analysis.",
        challenge:
            "Maintaining low API latency under frequent market-data reads while enforcing strict multi-role access across 10+ interconnected financial and educational entities.",
        contribution:
            "Architected 5+ RESTful API modules using ASP.NET Core and Onion Architecture, reduced average API response time by ~40% with Redis caching and EF Core indexing, implemented JWT & OAuth2 RBAC for 3 roles, authored SQL Server stored procedures, and code-split React routes.",
        stack: [
            "ASP.NET Core",
            "Entity Framework Core",
            "SQL Server",
            "Redis",
            "React",
            "JWT & OAuth2",
        ],
        githubUrl: "https://github.com/adham7700",
        liveUrl: null,
        images: [
            {
                src: "/projects/stocksquares-1.svg",
                alt: "StockSquares trading simulation and market dashboard illustrative preview",
                label: "Trading Platform",
                caption:
                    "Virtual trading simulation, portfolio tracking, and Redis-cached market data overview (illustrative preview — replace with screenshot).",
            },
            {
                src: "/projects/stocksquares-2.svg",
                alt: "StockSquares Onion Architecture and RBAC modules illustrative preview",
                label: "Architecture & Modules",
                caption:
                    "Onion Architecture backend layers, 5+ core API modules, and JWT/OAuth2 role-based access control (illustrative preview — replace with screenshot).",
            },
        ],
    },
    {
        id: "doctor-booking",
        name: "Doctor Booking",
        file: "booking-api.yaml",
        subtitle: "Patient Scheduling & Clinic Availability Platform (DEPI Capstone)",
        category: "ASP.NET Core MVC · Web API",
        code: [
            { text: "apiVersion: ", cls: "kw" },
            { text: "apps/v1\n", cls: "plain" },
            { text: "kind: ", cls: "kw" },
            { text: "AppointmentService\n", cls: "fn" },
            { text: "metadata:\n  name: ", cls: "kw" },
            { text: "doctor-booking-platform", cls: "str" },
        ],
        purpose:
            "Clinic appointment booking application designed for patient scheduling, doctor availability management, and automated appointment reminder notifications.",
        challenge:
            "Coordinating conflict-free doctor availability slots across patients while integrating external reminder notifications cleanly into an ASP.NET Core MVC workflow.",
        contribution:
            "Designed the relational SQL Server schema and Entity Framework Core data layer from scratch, built patient booking and doctor schedule management flows in ASP.NET Core MVC, and integrated a third-party Web API for automated appointment reminders.",
        stack: [
            "ASP.NET Core MVC",
            "Entity Framework Core",
            "SQL Server",
            "Web API",
            "C#",
        ],
        githubUrl: "https://github.com/adham7700",
        liveUrl: null,
        images: [
            {
                src: "/projects/doctor-booking-1.svg",
                alt: "Doctor Booking patient scheduling interface illustrative preview",
                label: "Booking Interface",
                caption:
                    "Patient appointment scheduling and doctor availability slot selection flow (illustrative preview — replace with screenshot).",
            },
            {
                src: "/projects/doctor-booking-2.svg",
                alt: "Doctor Booking availability schema and reminder API illustrative preview",
                label: "Schedule & Reminders",
                caption:
                    "Relational scheduling model with Entity Framework Core and third-party reminder API integration (illustrative preview — replace with screenshot).",
            },
        ],
    },
    {
        id: "reviveui-42",
        name: "ReviveUI 4.2",
        file: "revive-shell.java",
        subtitle: "Modern Touch Shell & Integrated Web Browser for Android 4.2",
        category: "System UI Innovation · Legacy Android",
        code: [
            { text: "class ", cls: "kw" },
            { text: "ReviveShell", cls: "fn" },
            { text: " {\n", cls: "plain" },
            { text: "  // Android 4.2 UI & Browser\n", cls: "cm" },
            { text: "  api = ", cls: "plain" },
            { text: "17", cls: "str" },
            { text: "; browser = ", cls: "plain" },
            { text: "true", cls: "str" },
            { text: ";\n}", cls: "plain" },
        ],
        purpose:
            "An innovative modern launcher UI and built-in lightweight browser crafted specifically to modernize legacy Android 4.2 devices and extend their everyday usability.",
        challenge:
            "Delivering a responsive, contemporary interface and usable web browsing experience within the strict API 17, memory, and hardware limits of Android 4.2.",
        contribution:
            "Designed and built a clean, low-overhead touch interface paired with a dedicated integrated browser tailored for Android 4.2 hardware, replacing dated stock menus with a cohesive modern experience.",
        stack: ["Android 4.2 (API 17)", "Custom Launcher UI", "Integrated Browser"],
        githubUrl: "https://github.com/adham7700",
        liveUrl: null,
        images: [
            {
                src: "/projects/reviveui-42-1.svg",
                alt: "ReviveUI 4.2 modern launcher shell for Android 4.2 illustrative preview",
                label: "Android 4.2 Shell UI",
                caption:
                    "Reimagined low-overhead touch shell and quick app dock built for Android 4.2 devices (illustrative preview — replace with real device capture).",
            },
            {
                src: "/projects/reviveui-42-2.svg",
                alt: "ReviveUI 4.2 integrated lightweight browser illustrative preview",
                label: "Integrated Browser",
                caption:
                    "Built-in lightweight web browser with touch-friendly navigation designed for legacy Android 4.2 hardware (illustrative preview — replace with real device capture).",
            },
        ],
    },
    {
        id: "router-device-blocker",
        name: "Router Device Blocker",
        file: "router-blocker.js",
        subtitle: "Automated Local Network Device Access & Blocking Utility",
        category: "Networking · Automation",
        code: [
            { text: "async function ", cls: "kw" },
            { text: "toggleDevice", cls: "fn" },
            { text: "(mac) {\n", cls: "plain" },
            { text: "  // Automate router access rules\n", cls: "cm" },
            { text: "  return ", cls: "kw" },
            { text: "router.setBlocked(mac, true)", cls: "str" },
            { text: ";\n}", cls: "plain" },
        ],
        purpose:
            "Utility for quickly viewing connected devices on a local router and blocking or unblocking specific devices without manually navigating slow router admin pages.",
        challenge:
            "Automating router authentication and access-control rule updates reliably across local network sessions.",
        contribution:
            "Built the device-blocking workflow and open-sourced the tool on GitHub to streamline everyday network access management.",
        stack: ["JavaScript", "Networking", "Router Automation"],
        githubUrl: "https://github.com/adham7700/router-device-blocker",
        liveUrl: null,
        images: [
            {
                src: "/projects/router-blocker-1.svg",
                alt: "Router Device Blocker connected devices list illustrative preview",
                label: "Connected Devices",
                caption:
                    "Connected devices overview with quick block/allow status indicators (illustrative preview — replace with real screenshot).",
            },
            {
                src: "/projects/router-blocker-2.svg",
                alt: "Router Device Blocker automation workflow illustrative preview",
                label: "Automation Flow",
                caption:
                    "Automated router session authentication and MAC-level rule toggling workflow (illustrative preview — replace with real screenshot).",
            },
        ],
    },
];
