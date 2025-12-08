<script setup lang="ts" />

<template>
    <nav class="sidebar">
        <ul>
            <li><router-link to="/dashboard">Dashboard</router-link></li>
            <li><router-link to="/dashboard/settings">Settings</router-link></li>
        </ul>
    </nav>
</template>

<style scoped>
.sidebar {
    width: 10rem;
    background: #5c5c5c;
    color: white;
    padding: 1rem;
}

.sidebar a {
    color: white;
    text-decoration: none;
}

.sidebar li {
    margin: 1rem 0;
}
</style>
