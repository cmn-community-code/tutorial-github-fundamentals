<script lang="ts">
  import logo from "./assets/ccc-logo.png";
  import { team } from "./team";
</script>

<header>
  <img src={logo} alt="CMN Community Code logo" />
  <h1>CMN Workshop</h1>
</header>

<main>
  <ul>
    {#each team as colleague (colleague.name)}
      <li>
        <span class="role">{colleague.role}</span>
        <h2>{colleague.name}</h2>
        <p>{colleague.message}</p>
      </li>
    {/each}
  </ul>
</main>

<style>
  :global(body) {
    --purple: #3625a0;
    --teal: #50d3ba;
    --pink: #f4378d;
    --background: #fdfdff;

    margin: 0;
    background: var(--background);
    color: var(--purple);
    font-family: "Nunito Sans", system-ui, sans-serif;
  }

  header {
    padding: 3rem 1rem;
    background: var(--purple);
    color: #fff;
    text-align: center;
  }

  header img {
    width: 6rem;
  }

  h1,
  h2 {
    font-family: Cairo, system-ui, sans-serif;
    font-weight: 700;
  }

  h1 {
    margin: 0.5rem 0 0;
    font-size: 2.5rem;
    text-transform: uppercase;
  }

  main {
    max-width: 60rem;
    margin: 0 auto;
    padding: 2rem 1rem;
  }

  ul {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
    gap: 1.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    padding: 1.5rem;
    background: #fff;
    border-top: 4px solid var(--teal);
    border-radius: 1rem;
    box-shadow: 0 4px 16px rgb(54 37 160 / 0.08);
  }

  .role {
    color: var(--pink);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  h2 {
    margin: 0.25rem 0 0.5rem;
  }

  p {
    margin: 0;
  }
</style>
