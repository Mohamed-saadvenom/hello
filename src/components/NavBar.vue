<template>
  <div>
    <router-link :to="{name:'home'}" active-class="active" exact>Home</router-link> |
    <router-link to="/about" active-class="active">About</router-link> |
    <router-link to="/posts" active-class="active">posts</router-link> |
    <router-link to="/users" active-class="active">users</router-link>
  </div>
</template>
