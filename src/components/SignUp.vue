<script setup>
import { ref } from 'vue';

const showPassword = ref(false);
const showConfirmPassword = ref(false);

// models
const name = ref(null);
const email = ref(null);
const phone = ref(null);
const deliveryaddress = ref(null);
const password = ref(null);

// functions
function signUp() {
  const signUpData = {
    name: name.value,
    email: email.value,
    phone: phone.value,
    deliveryaddress: deliveryaddress.value,
    password: password.value,
  };
  try {
    localStorage.setItem('signUpData', JSON.stringify(signUpData));
    console.log("Saved:", signUpData);
  } catch (error) {
    console.error("signUp process failed:", error);
  }
}
</script>

<template>
  <v-container align="center">
    <v-row justify="center">
      <v-col>
        <v-card class="pa-6" max-width="600" color="lime-accent-4">
          <v-card-title>Sign Up</v-card-title>

          <v-text-field 
            v-model="name" 
            label="Name"
            :rules="[(v) => !!v || 'Name is required']">
          </v-text-field>

          <v-text-field 
            v-model="email" 
            label="Email"
            :rules="[
              (v) => !!v || 'Email is required',
              (v) => /.+@.+\..+/.test(v) || 'Email must be valid',
            ]"
            required>
          </v-text-field>

          <v-text-field v-model="phone" label="Phone" type="number"></v-text-field>

          <v-text-field 
            v-model="deliveryaddress" 
            label="Delivery Address"
            :rules="[(v) => !!v || 'Delivery Address is required']">
          </v-text-field>

          <v-text-field 
            v-model="password" 
            label="Password"
            :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
            :type="showPassword ? 'text' : 'password'"
            @click:append="showPassword = !showPassword"
            :rules="[
              (v) => !!v || 'Password is required',
              (v) => v.length >= 8 || 'Password must be at least 8 characters',
            ]"
            required>
          </v-text-field>

          <v-text-field 
            label="Confirm Password"
            :append-icon="showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'"
            :type="showConfirmPassword ? 'text' : 'password'"
            @click:append="showConfirmPassword = !showConfirmPassword"
            :rules="[
              (v) => !!v || 'Please confirm your password',
              (v) => v === password || 'Passwords must match',
            ]"
            required>
          </v-text-field>

          <v-card-text>
            Already have an account?
            <router-link to="/Login">Back to Login</router-link>
          </v-card-text>

          <v-btn color="white" variant="elevated" @click="signUp" class="mt-4">
            Sign Up
          </v-btn>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
