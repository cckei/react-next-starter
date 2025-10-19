// create a query type for graphql to get the form entries
import { gql } from '@apollo/client'

export const FormQuery = gql`
    query FormQuery {
        forms {
            title
            personal {
                email {
                    id
                    displayName
                    placeholder
                    required
                    default
                    error
                }
                firstName {
                    id
                    displayName
                    placeholder
                    required
                    default
                }
                lastName {
                    id
                    displayName
                    placeholder
                    required
                    default
                }
            }
        }
    }
`