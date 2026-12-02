import {
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

const SIGNATURE = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;

export class SubmitConsentDto {
  @IsString()
  @MinLength(1)
  @MaxLength(40)
  version: string;

  @IsArray()
  @ArrayUnique()
  @IsString({ each: true })
  agreedCodes: string[];

  @IsBoolean()
  isMinor: boolean;

  @IsString()
  @Matches(SIGNATURE)
  @MaxLength(700_000)
  signatureDataUrl: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  healthNote?: string;

  @IsOptional()
  @IsString()
  @MaxLength(80)
  guardianName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(40)
  guardianPhone?: string;

  @IsOptional()
  @IsString()
  @MaxLength(40)
  guardianRelation?: string;

  @IsOptional()
  @IsString()
  @Matches(SIGNATURE)
  @MaxLength(700_000)
  guardianSignatureDataUrl?: string;
}
