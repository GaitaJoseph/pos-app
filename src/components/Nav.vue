<script setup>
    import { ref, computed, onMounted } from 'vue'
    import {useRouter} from "vue-router";
    import { useDisplay } from 'vuetify'
    import axios from "axios";
    import Swal from "sweetalert2";
    

    let router = useRouter();
    const drawer = ref(false)
    const shopName = ref('GAI-TECH POS')
    
    const { mdAndUp } = useDisplay()
    const isPermanent = computed(() => mdAndUp.value)

    let handleLogout = async () => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "You will be logged out of your account.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, Logout",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
  });

  if (result.isConfirmed) {
    try {
      let response = await axios.post("/logout");

      if (response?.data?.status === 200) {
        await Swal.fire({
          icon: "success",
          title: "Logged Out",
          text: response?.data?.message || "Logout successful",
          timer: 1200,
          showConfirmButton: false,
        });

        router.push("/");
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Logout Failed",
        text:
          error?.response?.data?.message ||
          error?.message ||
          "Something went wrong",
      });
    }
  }
};

    const toggleDrawer = () => {
      drawer.value = !drawer.value
    }
    
    onMounted(() => {
      if (mdAndUp.value) drawer.value = true
    })
    </script>
    
    <template>
     <v-app-bar app color="info" dark elevate-on-scroll>
  
  <!-- Menu icon for mobile -->
  <v-app-bar-nav-icon v-if="!isPermanent" @click="toggleDrawer" />

  <!-- Logo -->
  <v-avatar size="50" class="ma-3">
    <img src="/logo.webp" alt="logo" height="50" style="object-fit: contain;" />
  </v-avatar>

  <!-- Shop name -->
    <div class="d-flex align-center flex-grow-1">
    <v-toolbar-title class="text-h6">
      {{ shopName }}
    </v-toolbar-title>
  </div>


  <!-- Optional: Spacer to push actions to the right -->
  <v-spacer></v-spacer>

  <!-- Optional: Logout button or user avatar -->
  <!-- <v-btn icon @click="handleLogout"><v-icon>mdi-logout</v-icon></v-btn> -->

</v-app-bar>

    
      <!-- Drawer -->
     <v-navigation-drawer
        app
        v-model="drawer"
        :permanent="isPermanent"
        temporary
      >
        <v-list nav>

  <v-list-item to="/dashboard">
    <v-list-item-icon>
      <v-icon>mdi-view-dashboard</v-icon>
    </v-list-item-icon>
    <v-list-item-title>Dashboard</v-list-item-title>
  </v-list-item>

  <v-list-item to="/category">
    <v-list-item-icon>
      <v-icon>mdi-shape-outline</v-icon>
    </v-list-item-icon>
    <v-list-item-title>Category</v-list-item-title>
  </v-list-item>

  <v-list-item to="/products">
    <v-list-item-icon>
      <v-icon>mdi-package-variant-closed</v-icon>
    </v-list-item-icon>
    <v-list-item-title>Stock Management</v-list-item-title>
  </v-list-item>

  <v-list-item to="/cart">
    <v-list-item-icon>
      <v-icon>mdi-cart</v-icon>
    </v-list-item-icon>
    <v-list-item-title>Make Sales</v-list-item-title>
  </v-list-item>

  <v-list-item to="/returned">
    <v-list-item-icon>
      <v-icon>mdi-backup-restore</v-icon>
    </v-list-item-icon>
    <v-list-item-title>Returned Products</v-list-item-title>
  </v-list-item>

  <v-list-item to="/damaged">
    <v-list-item-icon>
      <v-icon>mdi-alert-circle-outline</v-icon>
    </v-list-item-icon>
    <v-list-item-title>Damaged Products</v-list-item-title>
  </v-list-item>

  <v-list-item to="/reports">
    <v-list-item-icon>
      <v-icon>mdi-chart-bar</v-icon>
    </v-list-item-icon>
    <v-list-item-title>Sales Report</v-list-item-title>
  </v-list-item>

  <v-list-item to="/expenses">
    <v-list-item-icon>
      <v-icon>mdi-cash-multiple</v-icon>
    </v-list-item-icon>
    <v-list-item-title>Expenses And Billing</v-list-item-title>
  </v-list-item>

  <v-list-item @click="handleLogout" class="bg-red rounded">
    <v-list-item-icon>
      <v-icon>mdi-logout</v-icon>
    </v-list-item-icon>
    <v-list-item-title>Logout</v-list-item-title>
  </v-list-item>

</v-list>

      </v-navigation-drawer>
    </template>
    