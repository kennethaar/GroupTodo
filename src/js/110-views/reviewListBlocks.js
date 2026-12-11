/* A built-in step list as the outline of the Weekly review page: a section,
   its steps, and under each step its note, then its substeps. */
function reviewListBlocks(list) {
  return list.map(([section, steps]) => newBlock({title: section,
    children: steps.map(([title, note, subs = []]) => newBlock({title, children: [note, ...subs].map(t => newBlock({title: t}))}))}));
}
