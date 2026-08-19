/**
 * "DS" monogram drawn on a 64px pixel grid, in the blocky style the rest of the
 * site's rules and dividers use.
 */
export function SiteMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 448 320"
      aria-hidden
      {...props}
    >
      <path
        fill="currentColor"
        d="M0 0h64v320H0zM64 0h128v64H64zM128 64h64v192h-64zM64 256h128v64H64zM256 0h192v64H256zM256 64h64v64h-64zM256 128h192v64H256zM384 192h64v64h-64zM256 256h192v64H256z"
      />
    </svg>
  )
}

export function getMarkSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 448 320"><path fill="currentColor" d="M0 0h64v320H0zM64 0h128v64H64zM128 64h64v192h-64zM64 256h128v64H64zM256 0h192v64H256zM256 64h64v64h-64zM256 128h192v64H256zM384 192h64v64h-64zM256 256h192v64H256z"/></svg>`
}
