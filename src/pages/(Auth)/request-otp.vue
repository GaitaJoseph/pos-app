<script setup>
import { ref } from "vue"
import Swal from "sweetalert2"
import axios from "axios"
import {useRouter} from "vue-router";

let router = useRouter();

const passwordResetEmail = ref("")

const requestOtp = async () => {
  if (!passwordResetEmail.value) {
    Swal.fire({
      icon: "warning",
      text: "Please enter your email address",
    })
    return
  }

  // Replace with your API call
  console.log("Sending OTP to:", passwordResetEmail.value)

  try{
    let response = await axios.post("/password-reset-otp",{
        email : passwordResetEmail.value
    });

    if(response?.data?.status === 200){
        passwordResetEmail.value = null;
         Swal.fire({
            toast: true,
            position: "top-end",
            icon: "success",
            title: "OTP request sent",
            timer: 1500,
            showConfirmButton: false,
        })

        router.push('/password-reset')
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
      
      <v-card-title class="text-start text-h6 font-weight-bold mb-4">
        <v-avatar size="100"  class="mb-4">
            <img src="/logo.webp" alt="logo" height="100" width="100" />
          </v-avatar>
        Reset Password
      </v-card-title>

      <v-text-field
        v-model="passwordResetEmail"
        type="email"
        color="info"
        label="Enter your email to receive OTP"
        variant="outlined"
        hint="Only use the email linked to your account"
        persistent-hint
      />

      <div class="d-flex justify-center mt-6">
        <v-btn
          :disabled="!passwordResetEmail"
          @click="requestOtp"
          color="info"
          variant="flat"
          width="200"
        >
          Request OTP
        </v-btn>
      </div>

    </v-card>
  </v-container>
</template>
