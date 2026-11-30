import {TransferIcon} from '@sanity/icons/Transfer'
import {defineField, defineType} from 'sanity'

const isInternal = (value: string) => value.startsWith('/') && !value.startsWith('//')
const isExternal = (value: string) => /^https?:\/\//.test(value)

/**
 * Keeps an old URL working after a slug change. The frontend looks a missing path up by `from`
 * and answers 301 (permanent) or 302.
 */
export const redirect = defineType({
  name: 'redirect',
  title: 'Redirect',
  type: 'document',
  icon: TransferIcon,
  fields: [
    defineField({
      name: 'from',
      title: 'From (old path)',
      description: 'Absolute path including the language prefix, e.g. /old-slug or /it/vecchio-slug',
      type: 'string',
      validation: (rule) =>
        rule
          .required()
          .custom((value) =>
            !value || (isInternal(value) && !/\s/.test(value))
              ? true
              : 'Must start with a single "/" and contain no spaces',
          ),
    }),
    defineField({
      name: 'to',
      title: 'To (new path or URL)',
      description: 'Absolute path (e.g. /about) or a full http(s) URL',
      type: 'string',
      validation: (rule) =>
        rule.required().custom((value, context) => {
          if (!value) return true
          if (!isInternal(value) && !isExternal(value)) return 'Must be a path or an http(s) URL'
          return value === (context.document as {from?: string} | undefined)?.from
            ? 'Cannot redirect to itself'
            : true
        }),
    }),
    defineField({
      name: 'permanent',
      title: 'Permanent (301)',
      description: 'Turn off for a temporary (302) redirect',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {from: 'from', to: 'to', permanent: 'permanent'},
    prepare({from, to, permanent}) {
      return {title: `${from} → ${to}`, subtitle: permanent === false ? '302 temporary' : '301 permanent'}
    },
  },
})
