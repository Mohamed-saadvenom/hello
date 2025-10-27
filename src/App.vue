<template>
  <div id="app">
    <nav>
      <CounterFirst></CounterFirst>
      <InfoFirst ></InfoFirst>
      <LikeCom></LikeCom>
    </nav>
  </div>
</template>
<script>
import CounterFirst from "./components/CounterFirst.vue";
import InfoFirst from "./components/InfoFirst.vue";
import LikeCom from "./components/LikeCom.vue";
export default {
  components: {
    CounterFirst,
    InfoFirst,
    LikeCom
  },
 
};
</script>
<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

nav {
  padding: 30px;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
}

nav a.router-link-exact-active {
  color: #42b983;
}
</style>
