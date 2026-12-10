import { type ComponentProps } from 'react'
import { Pressable, PressableProps } from 'react-native'
import { MaterialIcons } from '@react-native-vector-icons/material-icons'

type Props = PressableProps & {
  name: ComponentProps<typeof MaterialIcons>['name']
}

export function ButtonIcon({ name, ...rest }: Props) {
  return (
    <Pressable {...rest}>
      <MaterialIcons name={name} size={24} />
    </Pressable>
  )
}
