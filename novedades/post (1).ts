import {defineType, defineField, defineArrayMember} from 'sanity'

export const post = defineType({
  name: 'post',
  title: 'Noticia',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL del artículo',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'mainImage',
      title: 'Foto principal',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Descripción de la foto', type: 'string'})],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Fecha de publicación',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Texto del artículo',
      type: 'array',
      of: [
        defineArrayMember({type: 'block'}),
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [defineField({name: 'alt', title: 'Descripción de la foto', type: 'string'})],
        }),
      ],
    }),
  ],
  orderings: [
    {title: 'Más recientes', name: 'publishedAtDesc', by: [{field: 'publishedAt', direction: 'desc'}]},
  ],
  preview: {
    select: {title: 'title', media: 'mainImage', date: 'publishedAt'},
    prepare({title, media, date}) {
      return {title, media, subtitle: date ? new Date(date).toLocaleDateString('es-ES') : 'Sin fecha'}
    },
  },
})
