import 'reflect-metadata';
import { validate } from 'class-validator';
import { CreatePokemonDto } from './create-pokemon.dto';

describe('CreatePokemonDto', () => {
  it('Should be valid with all values', async () => {
    const dto = new CreatePokemonDto();
    dto.name = 'Pikachu';
    dto.type = 'Electric';
    dto.hp = 100;
    dto.sprites = ['sprite1.png', 'sprite2.png'];

    const errors = await validate(dto);

    expect(errors.length).toBe(0);
  });

  it('hp must be a positive number', async () => {
    const dto = new CreatePokemonDto();
    dto.name = 'Pikachu';
    dto.type = 'Electric';
    dto.hp = -10; // Invalid value

    const errors = await validate(dto);
    const hpError = errors.find((error) => error.property === 'hp');
    const constraints = hpError?.constraints;

    expect(hpError).toBeDefined();
    expect(constraints).toEqual(
      expect.objectContaining({ min: 'hp must not be less than 0' }),
    );

    expect(hpError?.constraints?.min).toBeDefined();
  });

  it('Should be invalid with non-string sprites', async () => {
    const dto = new CreatePokemonDto();
    dto.name = 'Pikachu';
    dto.type = 'Electric';
    dto.hp = 100;
    dto.sprites = [123, 456] as unknown as string[]; // Invalid value

    const errors = await validate(dto);
    console.log(errors);

    const spritesError = errors.find((error) => error.property === 'sprites');
    console.log(spritesError);
    expect(spritesError).toBeDefined();
  });
});
