import { StyleSheet, View, Image, TouchableOpacity } from 'react-native';
import Typography from './Typography';

const AdCard = () => {
  return (
    <View style={styles.card}>
      <Typography variant="caption" style={styles.adLabel}>Sponsored</Typography>
      <View style={styles.content}>
        <View style={styles.imagePlaceholder} />
        <View style={styles.details}>
          <Typography variant="h3" style={styles.brand}>Local Bakers Co.</Typography>
          <Typography variant="caption" style={styles.tagline}>Fresh bread delivered to your doorstep in Jubilee Hills!</Typography>
          <TouchableOpacity style={styles.cta}>
            <Typography variant="caption" color="#fff" style={{ fontWeight: 'bold' }}>Order Now</Typography>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fffbe6',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ffe58f',
  },
  adLabel: {
    fontSize: 10,
    color: '#856404',
    fontWeight: 'bold',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  content: {
    flexDirection: 'row',
  },
  imagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 4,
    backgroundColor: '#ffe58f',
    marginRight: 12,
  },
  details: {
    flex: 1,
  },
  brand: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  tagline: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
    marginBottom: 8,
  },
  cta: {
    backgroundColor: '#856404',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  ctaText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default AdCard;
