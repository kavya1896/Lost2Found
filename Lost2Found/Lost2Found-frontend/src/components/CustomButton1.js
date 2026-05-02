import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '../constants/colors';

const CustomButton1 = ({
  iconName,
  label,
  description,
  onPress,
  navigation,
}) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <View style={styles.content}>
        <Icon
          name={iconName}
          size={20}
          color={colors.backgroundWhite}
          style={styles.icon}
        />
        <View>
          <Text style={styles.label}>{label}</Text>
          {description ? (
            <Text style={styles.description}>{description}</Text>
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default CustomButton1;

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginVertical: 8,
    elevation: 2,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 10,
  },
  label: {
    color: colors.buttonText,
    fontSize: 16,
    fontWeight: 'bold',
  },
  description: {
    color: '#eee',
    fontSize: 12,
  },
});
