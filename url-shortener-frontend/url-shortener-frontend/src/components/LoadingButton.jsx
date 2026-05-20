export default function LoadingButton({ loading, children, className = '', ...props }) {
  return (
    <button className={`btn-primary ${className}`} disabled={loading || props.disabled} {...props}>
      {loading ? (
        <span className="inline-flex items-center gap-2">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          Processing
        </span>
      ) : children}
    </button>
  );
}
