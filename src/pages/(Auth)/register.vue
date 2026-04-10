<script setup>
import { ref, onMounted } from 'vue';
import Swal from "sweetalert2";
import axios from "axios";
import { useRouter } from 'vue-router';

const router = useRouter();

const email = ref('');
const password = ref('');
const name = ref('');
const password_confirm = ref('');

const register = async () => {
    //setting email and password as required
  if (!email.value || !password.value || !name.value || !password_confirm.value) {
    Swal.fire({
      title: 'Error',
      text: "All fields are required",
      icon: "error",
      confirmButtonText: "OK"
    });
    return;
  }

  //setting password and password confirm equal
  if (password.value !== password_confirm.value) {
    Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'error',
        title: 'Passwords do not match',
        showConfirmButton: false,
        timer: 4000,
        timerProgressBar: true,
    });
    return;
  }

  try {
    const response = await axios.post("/register", {
      email: email.value,
      password: password.value,
      name: name.value,
      password_confirmation: password_confirm.value
    });

    if (response.data.status === 201) {
    Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: 'Registration successful',
        showConfirmButton: false,
        timer: 2000,
        timerProgressBar: true,
        didClose: () => {
            router.push("/dashboard");
        }
      });
    }

  } catch (error) {
    Swal.fire({
      title: 'Error',
      text: error.response?.data?.message || "Something went wrong",
      icon: "error",
      confirmButtonText: "OK"
    });
  }
};

const greetings = ref('');

const timeGreetings = () => {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) {
    greetings.value = 'Good morning, welcome back';
  } else if (hour >= 12 && hour < 17) {
    greetings.value = 'Good afternoon, welcome back';
  } else if (hour >= 17 && hour < 20) {
    greetings.value = 'Good evening, welcome back';
  } else {
    greetings.value = 'Good night, welcome back';
  }
};

onMounted(() => {
  timeGreetings();
});
</script>


<template>
  <v-row justify="center" align="center">
    <v-col cols="12" md="5">
      <v-card elevation="8" variant="outlined" class="ma-4 pa-3">
        <v-card-text elevation="8" class="text-center">

          <v-avatar size="100"  class="mb-4">
            <img src="/logo.webp" alt="logo" height="100" width="100" />
          </v-avatar>

          <div class="fw-bold">{{ greetings.toUpperCase() }}</div>
        </v-card-text>

        <v-card-title class="text-center">
         Register Here
        </v-card-title>

      <v-form @submit.prevent="register" class="px-4">
        <v-text-field
            v-model="name"
            type="text"
            prepend-inner-icon="mdi-account"
            label="Full Name"
            clearable
            class="mb-4"
            variant="outlined"
        />

        <v-text-field
            v-model="email"
            type="email"
            prepend-inner-icon="mdi-email"
            label="Email"
            clearable
            class="mb-4"
            variant="outlined"
        />

        <v-text-field
            v-model="password"
            type="password"
            prepend-inner-icon="mdi-lock"
            label="Password"
            clearable
            class="mb-4"
            variant="outlined"
        />

        <v-text-field
            v-model="password_confirm"
            type="password"
            prepend-inner-icon="mdi-lock-check"
            label="Confirm Password"
            clearable
            class="mb-4"
            variant="outlined"
        />

        <v-btn
            type="submit"
            variant="flat"
            color="primary"
            class="w-100 my-4"
        >
            <v-icon start icon="mdi-account-plus-outline" />
            Register
        </v-btn>
        </v-form>

   

      
            <!-- redirecting to registration form -->
             <div>
                Have an account? ,click here  
                <RouterLink class="mx-2" to="/">
                    <v-icon class="mx-2" start icon="mdi-arrow-right"/>Login
                </RouterLink>
             </div>
             

             <div class="my-2">
                Forgot password?,click here to reset 
                <RouterLink to="/request-otp">
                    <v-icon class="mx-2" start icon="mdi-account-edit"/>Reset password
                </RouterLink>
             </div>
      
      </v-card>
    </v-col>
  </v-row>
</template>
