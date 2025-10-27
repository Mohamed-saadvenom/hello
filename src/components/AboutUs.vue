<template>
  <div>
    <h1>about us</h1>
    <button @click="gohome">go to home after 1 second</button>
  </div>
</template>

<script>
export default {
  methods: {
    gohome: function () {
      setTimeout(() => {
        this.$router.push("/users");
      }, 1000);
      console.log("clicked");
    },
  },
  beforeRouteEnter(to, from, next) {
    console.log("eneter xnn")
    next();
  },
};
</script>
