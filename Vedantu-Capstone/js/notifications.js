
const defaultNotifications = [
    {
        id: 1,
        icon: "🎥",
        title: "Upcoming Live Class",
        message: "JavaScript Fundamentals class is scheduled for December 4 at 2:00 PM.",
        time: "Today",
        read: false
    },
    {
        id: 2,
        icon: "📝",
        title: "Assignment Reminder",
        message: "Your HTML Portfolio Website assignment is due on December 5.",
        time: "1 hour ago",
        read: false
    },
    {
        id: 3,
        icon: "🧠",
        title: "New Quiz Available",
        message: "A new JavaScript practice quiz is available. Test your knowledge!",
        time: "Yesterday",
        read: false
    },
    {
        id: 4,
        icon: "📚",
        title: "New Study Material",
        message: "New CSS learning notes have been added to your study materials.",
        time: "Yesterday",
        read: false
    },
    {
        id: 5,
        icon: "🏆",
        title: "Learning Achievement",
        message: "Congratulations! You have completed 75% of your learning progress.",
        time: "2 days ago",
        read: false
    }
];

function loadNotifications() {
    try {
        const saved = localStorage.getItem("vedantuNotifications");
        return saved ? JSON.parse(saved) : defaultNotifications;
    } catch {
        return defaultNotifications;
    }
}

let notifications = loadNotifications();

function saveNotifications() {
    localStorage.setItem(
        "vedantuNotifications",
        JSON.stringify(notifications)
    );
}

function renderNotifications() {
    const list = document.getElementById("notificationList");

    const unread = notifications.filter(item => !item.read).length;

    document.getElementById("totalCount").textContent = notifications.length;
    document.getElementById("unreadCount").textContent = unread;

    if (notifications.length === 0) {
        list.innerHTML = `
            <div class="empty-message">
                <h3>🎉 You're all caught up!</h3>
                <p>No notifications available.</p>
            </div>
        `;
        return;
    }

    list.innerHTML = notifications.map(item => `
        <div class="notification-item ${item.read ? "" : "unread"}">
            <div class="notification-icon">${item.icon}</div>

            <div class="notification-info">
                <h3>${item.title}</h3>
                <p>${item.message}</p>
                <small>${item.time}</small>
            </div>

            ${item.read
                ? '<span>✓ Read</span>'
                : `<button class="read-btn" onclick="markRead(${item.id})">
                    Mark Read
                   </button>`
            }
        </div>
    `).join("");
}

function markRead(id) {
    notifications = notifications.map(item =>
        item.id === id ? { ...item, read: true } : item
    );

    saveNotifications();
    renderNotifications();
}

function markAllRead() {
    notifications = notifications.map(item => ({
        ...item,
        read: true
    }));

    saveNotifications();
    renderNotifications();
}

function clearAll() {
    if (confirm("Are you sure you want to clear all notifications?")) {
        notifications = [];
        saveNotifications();
        renderNotifications();
    }
}

renderNotifications();
