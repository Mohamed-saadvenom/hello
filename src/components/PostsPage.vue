<template>
  <div>
    <h1>posts</h1>
    <ul>
      <li>
        <router-link
          :to="{ name: 'single-post', params: { id: 1 } ,}"
          active-class="active"
          exact
          >post1</router-link
        >
        <router-link
          :to="{ name: 'single-post', params: { id: 2 }, query: { q: 2 } }"
          active-class="active"
          exact
          >post2</router-link
        >
      </li>
    </ul>
  </div>
</template>
<style>
ul li {
  list-style: none;
}
</style>
