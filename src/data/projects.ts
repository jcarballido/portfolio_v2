export type Project = {
  name:string,
  url:string,
  media: string,
  summary: string,
  stack: string[],
  link:string
}

export const projects: Project[] = [
  {
    name:'Safe_Config',
    url:'',
    media:'',
    summary:'An interactive 3D product configurator that allows a user to customize product with available components and visualize assemblies in real time.',
    stack: ['react','tailwind','nodejs','psql','supabase','R2'],
    link:'https://safeconfig.app'
  },
    {
    name:'Safe_IQ',
    url:'',
    media:'',
    summary:'An AI-powered chat application that retrieves, interprets, and answers questions about product specification, allowing users to access product information using natural language queries.',
    stack: ['react','tailwind','nodejs','psql','supabase','ollama'],
    link:'https://safeiq.app'
  },
  {
    name:'Dnnr.',
    url:'',
    media:'',
    summary:'A meal planning application for organizing recipes, and scheduling meals on a calendar to simplify meal planning during the week.',
    stack: ['react','tailwind','nodejs','psql','supabase','opencode'],
    link:'https://dnnr.net'
  },
  // {
  //   name:'Tully\'s Toots',
  //   url:'',
  //   media:'',
  //   summary:'A pet activity tracking application that lets owners log their pets daily bathroom habits. Owners can grant permission for others to add and edit daily habits, such as pet-sitters.'  
  // }
]