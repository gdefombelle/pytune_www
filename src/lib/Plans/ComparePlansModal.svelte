<script lang="ts">
  import { createEventDispatcher } from 'svelte';
  import { t } from '$lib/i18n/langStore';
  const dispatch = createEventDispatcher();
</script>

<style>
  .overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
  }

  .modal {
    background: #111;
    color: white;
    border-radius: 1rem;
    max-width: 900px;
    width: 95%;
    padding: 2rem;
    border: 1px solid rgba(255, 255, 255, 0.15);
    box-shadow: 0 0 25px rgba(51, 204, 102, 0.3);
  }

  h2 {
    color: #33cc66;
    text-align: center;
    margin-bottom: 1rem;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 1rem;
    font-size: 0.9rem;
  }

  th,
  td {
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    padding: 0.6rem 0.8rem;
    text-align: center;
  }

  th {
    color: #ffd700;
    font-weight: 600;
  }

  .close-btn {
    display: block;
    margin: 1.5rem auto 0;
    background: #33cc66;
    color: black;
    border: none;
    padding: 0.6rem 1.5rem;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
  }

  .close-btn:hover {
    background: #29a856;
  }
  @media (max-width: 480px) {
    .modal { padding: 1rem; }
    table { font-size: 0.8rem; }
    th, td { padding: 0.5rem 0.25rem; overflow-wrap: anywhere; }
  }
</style>

<div class="overlay">
  <div class="modal">
    <h2>{$t('plans.compare.cta')}</h2>

    <table>
      <thead>
        <tr>
          <th>{$t('plans.compare.feature')}</th>
          <th>{$t('plans.indy.solo.name')}</th>
          <th>{$t('plans.indy.multi.name')}</th>
          <th>Pro</th>
          <th>Pro++</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>{$t('plans.compare.pianos')}</td>
          <td>1</td>
          <td>3</td>
          <td>{$t('plans.compare.unlimited')}</td>
          <td>{$t('plans.compare.unlimited')}</td>
        </tr>
        <tr>
          <td>{$t('plans.compare.diagnostics')}</td>
          <td>✅</td>
          <td>✅</td>
          <td>✅</td>
          <td>✅</td>
        </tr>
        <tr>
          <td>{$t('plans.compare.pdf')}</td>
          <td>❌</td>
          <td>✅</td>
          <td>✅</td>
          <td>✅</td>
        </tr>
        <tr>
          <td>{$t('plans.compare.dashboard')}</td>
          <td>❌</td>
          <td>❌</td>
          <td>✅</td>
          <td>✅</td>
        </tr>
        <tr>
          <td>{$t('plans.compare.api')}</td>
          <td>❌</td>
          <td>❌</td>
          <td>❌</td>
          <td>✅</td>
        </tr>
      </tbody>
    </table>

    <button class="close-btn" on:click={() => dispatch('close')}>{$t('common.close')}</button>
  </div>
</div>
