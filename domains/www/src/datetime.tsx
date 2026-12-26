function formatDate(date: Date): string {
  // Always in UTC to avoid server/client diffs
  return date.toISOString().slice(0, 10);
}

/** Default human readable date of YYYY-MM-DD as a `<time />` */
export function Date(props: { class?: string; children: Date }) {
  return (
    <time class={props.class} datetime={props.children.toISOString()}>
      {formatDate(props.children)}
    </time>
  );
}
