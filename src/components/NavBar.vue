<script setup>
const isLoggedIn = JSON.parse(localStorage.getItem("isLoggedIn")); // This should be dynamically set based on actual login status   
const isAdmin =true
</script>
<template>  
 

    <v-app-bar color="lime-accent-4" >    
        <v-app-bar-title>Mama pima</v-app-bar-title>   

        <v-btn text to="/">Home</v-btn>
        <v-btn text to="/menu">Menu</v-btn>
        <v-btn text to="/Orders" v-if="isLoggedIn">MyOrders</v-btn>
        <v-btn text to="/Reservation">Reservation</v-btn>
        <v-btn text to="/ContactUs">ContactUs</v-btn>
        <v-btn text to="/admin" v-if="isLoggedIn && isAdmin">Admin</v-btn>
        <v-avatar text to="/UserProfile" v-if="isLoggedIn">
            <span class="text-h5 text-yellow">$#</span>
        </v-avatar>
        <v-btn text to="/Login" v-else>Login</v-btn>

        
    </v-app-bar>
</template>

