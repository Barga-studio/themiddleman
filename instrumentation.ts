// Au démarrage du serveur : Payload lance ses tâches programmées (purge des
// cartes, relevés SEO, publications, Barga AI) dans ce même processus. Une
// seule instance du site par base : pas de second « worker » à déployer.
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const [{ getPayload }, { default: config }] = await Promise.all([
    import("payload"),
    import("@payload-config"),
  ]);
  await getPayload({ config, cron: true });
}
