<script setup>
import { ref, onMounted } from 'vue';
import Swal from "sweetalert2";
import axios from "axios";
import { useRouter } from 'vue-router';

const router = useRouter();

const email = ref('');
const password = ref('');

const login = async () => {
  if (!email.value || !password.value) {
    Swal.fire({
      title: 'Error',
      text: "Email and Password fields are required",
      icon: "error",
      confirmButtonText: "OK"
    });
    return;
  }

  try {
    const response = await axios.post("/login", {
      email: email.value,
      password: password.value,
    });

    if (response.data.status == 200) {
      Swal.fire({
        toast: true,
        text: "Login successful",
        icon: "success",
        position: "top-end",
        showConfirmButton: false,
        timer: 1000,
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
        <v-card-text  class="text-center">

          <v-avatar size="100"  class="mb-4">
            <img src="/logo.webp" alt="logo" height="100" width="100" />
          </v-avatar>


          <div class="fw-bold">{{ greetings.toUpperCase() }}</div>
        </v-card-text>

        <v-card-title class="text-center">
          Login Here
        </v-card-title>

    <v-form @submit.prevent="login" class="px-4">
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

    <v-btn
        type="submit"
        variant="flat"
        color="primary"
        class="w-100 my-4"
    >
        <v-icon start icon="mdi-login" />
        Login
    </v-btn>
    </v-form>


      
            <!-- redirecting to registration form -->
             <div>
                Don't have an account? ,click here  
                <RouterLink class="mx-2" to="/register">
                    <v-icon class="mx-2" start icon="mdi-account-plus-outline"/>Register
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
