/** Site content parsed from src/data/constants.yml. */
import { parse } from 'yaml'
import constantsRaw from '../data/constants.yml?raw'

export const constants = parse(constantsRaw)
