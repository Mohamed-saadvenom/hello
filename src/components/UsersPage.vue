<template>
  <div>
    <h1>users</h1>
    <ul>
      <li>
        <router-link to="/users/1" active-class="active" exact
          >user1</router-link
        >
        <router-link to="/users/2" active-class="active" exact
          >user2</router-link
        >
      </li>
    </ul>
    <router-view></router-view>
  </div>
</template>
<style>
ul li {
  list-style: none;
}
</style>
