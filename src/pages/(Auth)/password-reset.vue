<script setup>
import { ref } from "vue";
import Swal from "sweetalert2";
import axios from "axios";
import {useRouter} from 'vue-router';

let router = useRouter();


const passwordResetEmail = ref("")
const otp = ref(null);
const newPassword = ref(null);

const passwordReset = async () => {
  
    if (!passwordResetEmail.value && !otp.value && !newPassword.value) {
    Swal.fire({
      icon: "warning",
      text: "All fields are required",
    })
    return
  }

  try{
    let response = await axios.post("/password-reset",{
        email : passwordResetEmail.value,
        otp : otp.value,
        password : newPassword.value
    });

    if(response?.data?.status === 422){
        Swal.fire({
        icon: "error",
        text: response?.data?.message,
    });
    }

    if(response?.data?.status === 200){

        passwordResetEmail.value = null;
        otp.value = null,
        newPassword.value = null
        
        Swal.fire({
            toast: true,
            position: "top-end",
            icon: "success",
            title: "OTP request sent",
            timer: 1500,
            showConfirmButton: false,
        });

        router.push('/')
    }
  }catch(error){
       Swal.fire({
      icon: "error",
      text: error?.response?.data?.message?.error,
    });
  }
}
</script>

<template>
  <v-container class="fill-height d-flex align-center justify-center">
    <v-card width="600" elevation="10" class="pa-6">
      
      <v-card-title class="text-center text-h6 font-weight-bold mb-4">
        <v-avatar size="100"  class="mb-4">
            <img src="/logo.webp" alt="logo" height="100" width="100" />
          </v-avatar>
        Reset Password
      </v-card-title>

      <v-text-field
        v-model="passwordResetEmail"
        type="email"
        color="info"
        label="Enter email that received otp code"
        variant="outlined"
        hint="Only use the email linked to your account"
        persistent-hint
      />

      <v-text-field
        class="my-4"
        v-model="otp"
        label="Enter OTP"
        variant="outlined"
        maxlength="6"
        type="text"
        color="info"
        hint="This otp will expire in 10 minutes"
        inputmode="numeric"
        />


      <v-text-field
        v-model="newPassword"
        type="text"
        color="info"
        label="Enter your new password"
        variant="outlined"
        hint="Your password must have 8 characters"
        persistent-hint
      />
      

      <div class="d-flex justify-center mt-6">
        <v-btn
          :disabled="!passwordResetEmail"
          @click="passwordReset"
          color="info"
          variant="flat"
          width="200"
        >
          Reset Password
        </v-btn>
      </div>

    </v-card>
  </v-container>
</template>
