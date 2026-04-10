<script setup>
  import Nav from '@/components/Nav.vue'
  </script>
  
  <template>
  <v-app>

    <!-- NAVIGATION -->
    <Nav 
      v-if="$route.path !== '/' && $route.path !== '/register' && $route.path !== '/password-reset' && $route.path !== '/request-otp'" 
    />

    <!-- MAIN CONTENT -->
    <v-main>
      <v-container fluid class="pa-4" style="overflow-y: auto; max-height: calc(100vh - 64px);">
        <router-view />
      </v-container>
    </v-main>


  </v-app>
</template>
